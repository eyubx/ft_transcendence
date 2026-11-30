package com.ordex.backend.account.service;

import com.ordex.backend.account.dto.friend.FriendResponse;
import com.ordex.backend.account.dto.friend.FriendResponse.Status;
import com.ordex.backend.common.entity.Friend;
import com.ordex.backend.common.entity.User;
import com.ordex.backend.common.enums.EventType;
import com.ordex.backend.common.sse.dto.SseFriendChanged;
import com.ordex.backend.common.sse.event.UserSseEvent;
import com.ordex.backend.common.exception.ApiException;
import com.ordex.backend.common.repository.FriendRepository;
import com.ordex.backend.common.service.LocalUploadService;
import jakarta.persistence.EntityManager;
import jakarta.persistence.LockModeType;
import org.springframework.context.ApplicationEventPublisher;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

@Service
public class FriendService {

    private final FriendRepository friendRepo;
    private final EntityManager entityManager;
    private final LocalUploadService localUploadService;
    private final ApplicationEventPublisher eventPublisher;

    public FriendService(
        FriendRepository friendRepo,
        EntityManager entityManager,
        LocalUploadService localUploadService,
        ApplicationEventPublisher eventPublisher
    ) {
        this.friendRepo = friendRepo;
        this.entityManager = entityManager;
        this.localUploadService = localUploadService;
        this.eventPublisher = eventPublisher;
    }

    @Transactional(readOnly = true)
    public List<FriendResponse> getPeople(Long userId) {
        Map<Long, Status> statuses = new HashMap<>();
        for (Friend friend : friendRepo.findByUserId(userId)) {
            boolean sent = friend.getRequester().getId().equals(userId);
            Long otherId = sent ? friend.getRecipient().getId() : friend.getRequester().getId();
            statuses.put(otherId, friend.isAccepted() ? Status.ACCEPTED : sent ? Status.SENT : Status.RECEIVED);
        }
        return friendRepo.findPeople(userId).stream().map(user -> new FriendResponse(
                user.getId(), user.getUserProfile().getFirstName(), user.getUserProfile().getLastName(),
                user.getUsername(), localUploadService.buildPublicUrl("avatars", user.getUserProfile().getAvatarPath()),
                statuses.getOrDefault(user.getId(), Status.NONE))).toList();
    }

    @Transactional
    public void request(Long userId, Long otherId) {
        lockUsers(userId, otherId);
        User recipient = entityManager.find(User.class, otherId);
        if (!recipient.isOnboarded() || !recipient.getStaffAccount().isEnabled()) {
            throw new ApiException(HttpStatus.BAD_REQUEST, "This user is not available");
        }
        if (friendRepo.findBetween(userId, otherId).isPresent()) {
            throw new ApiException(HttpStatus.CONFLICT, "A friendship or request already exists");
        }
        Friend friend = new Friend();
        friend.setRequester(entityManager.getReference(User.class, userId));
        friend.setRecipient(recipient);
        friendRepo.save(friend);
        notifyUser(userId, otherId, EventType.FRIEND_REQUESTED);
    }

    @Transactional
    public void accept(Long userId, Long otherId) {
        lockUsers(userId, otherId);
        Friend friend = findFriend(userId, otherId);
        if (!friend.getRecipient().getId().equals(userId)) {
            throw new ApiException(HttpStatus.FORBIDDEN, "Only the recipient can accept a request");
        }
        if (friend.isAccepted()) {
            throw new ApiException(HttpStatus.CONFLICT, "You are already friends");
        }
        friend.setAccepted(true);
        notifyUser(userId, otherId, EventType.FRIEND_ACCEPTED);
    }

    @Transactional
    public void remove(Long userId, Long otherId) {
        lockUsers(userId, otherId);
        Friend friend = findFriend(userId, otherId);
        EventType event = friend.isAccepted() ? EventType.FRIEND_REMOVED
                : friend.getRequester().getId().equals(userId) ? EventType.FRIEND_REQUEST_CANCELLED
                : EventType.FRIEND_REQUEST_DECLINED;
        friendRepo.delete(friend);
        notifyUser(userId, otherId, event);
    }

    private void notifyUser(Long actorId, Long recipientId, EventType event) {
        User actor = entityManager.getReference(User.class, actorId);
        eventPublisher.publishEvent(new UserSseEvent(recipientId, event,
                new SseFriendChanged(actorId, actor.getUsername())));
    }

    private Friend findFriend(Long userId, Long otherId) {
        return friendRepo.findBetween(userId, otherId)
                .orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "Friendship or request not found"));
    }

    private void lockUsers(Long userId, Long otherId) {
        if (userId.equals(otherId)) {
            throw new ApiException(HttpStatus.BAD_REQUEST, "You cannot add yourself as a friend");
        }
        // Lock in a consistent order so simultaneous requests cannot create two rows.
        for (Long id : List.of(Math.min(userId, otherId), Math.max(userId, otherId))) {
            if (entityManager.find(User.class, id, LockModeType.PESSIMISTIC_WRITE) == null) {
                throw new ApiException(HttpStatus.NOT_FOUND, "User not found");
            }
        }
    }
}
