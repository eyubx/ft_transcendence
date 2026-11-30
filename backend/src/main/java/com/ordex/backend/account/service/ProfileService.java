package com.ordex.backend.account.service;

import java.io.IOException;
import java.util.List;
import java.util.Locale;
import java.util.Map;

import org.springframework.http.HttpStatus;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.ordex.backend.account.dto.profile.ChangePasswordRequest;
import com.ordex.backend.account.dto.profile.ChangePinRequest;
import com.ordex.backend.account.dto.profile.ProfileResponse;
import com.ordex.backend.account.dto.profile.PeopleSearchResponse;
import com.ordex.backend.account.dto.profile.UpdateProfileRequest;
import com.ordex.backend.account.dto.profile.UploadAvatar;
import com.ordex.backend.common.entity.User;
import com.ordex.backend.common.entity.UserProfile;
import com.ordex.backend.common.exception.ApiException;
import com.ordex.backend.common.exception.ApiValidationException;
import com.ordex.backend.common.repository.UserRepository;
import com.ordex.backend.common.service.LocalUploadService;
import com.ordex.backend.common.sse.service.SseService;

@Transactional
@Service
public class ProfileService {

    private final UserRepository userRepo;
    private final PasswordEncoder encoder;
    private final LocalUploadService localUploadService;
    private final SseService sseService;

    public ProfileService(UserRepository userRepo, PasswordEncoder encoder, LocalUploadService localUploadService,
            SseService sseService) {
        this.userRepo = userRepo;
        this.encoder = encoder;
        this.localUploadService = localUploadService;
        this.sseService = sseService;
    }

    @Transactional(readOnly = true)
    public ProfileResponse getPublicProfile(Long userId) {
        User user = userRepo.findById(userId)
                .orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "User not found"));
        if (user.isPendingApproval()) {
            throw new ApiException(HttpStatus.NOT_FOUND, "User not found");
        }
        UserProfile profile = user.getUserProfile();
        String fullAvatarUrl = localUploadService.buildPublicUrl("avatars", profile.getAvatarPath());
        boolean isOnline = sseService.isConnected(userId);
        return new ProfileResponse(
                user.getId(),
                user.getUsername(),
                user.getEmail(),
                user.getStaffAccount().getRole(),
                fullAvatarUrl,
                profile.getFirstName(),
                profile.getLastName(),
                isOnline

        );
    }

    @Transactional(readOnly = true)
    public List<PeopleSearchResponse> searchPeople(String query) {
        String term = query.strip();
        if (term.isEmpty()) return List.of();
        if (term.length() > 100) throw new ApiException(HttpStatus.BAD_REQUEST, "Search is limited to 100 characters");
        String pattern = "%" + term.toLowerCase(Locale.ROOT).replace("!", "!!").replace("%", "!%").replace("_", "!_") + "%";
        return userRepo.searchPeople(pattern)
                .stream().map(user -> new PeopleSearchResponse(
                        user.getId(), user.getUserProfile().getFirstName(), user.getUserProfile().getLastName(),
                        user.getUsername(), localUploadService.buildPublicUrl("avatars", user.getUserProfile().getAvatarPath())))
                .toList();
    }


    public void changePassword(Long userId, ChangePasswordRequest request) {
        User user = userRepo.findById(userId)
                .orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "User not found"));

        if (!encoder.matches(request.oldPassword(), user.getPassword())) {
            throw new ApiValidationException(Map.of("oldPassword", "Current password is incorrect"));
        }

        user.setPassword(encoder.encode(request.password()));
        userRepo.save(user);
    }

    public void updateProfile(Long userId, UpdateProfileRequest request) {
        User user = userRepo.findById(userId)
                .orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "User not found"));
        UserProfile profile = user.getUserProfile();
        profile.setFirstName(request.firstName());
        profile.setLastName(request.lastName());
        userRepo.save(user);
    }

    public void uploadAvatar(Long userId, UploadAvatar request) throws IOException {
        User user = userRepo.findById(userId)
                .orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "User not found"));
        UserProfile profile = user.getUserProfile();
        String previousAvatar = profile.getAvatarPath();

        // Validate and store the new file first, so a rejected upload keeps the current avatar.
        profile.setAvatarPath(localUploadService.addAvatar(request.avatar()));
        userRepo.saveAndFlush(user);
        localUploadService.deleteAvatar(previousAvatar);
    }

    public void changePin(Long userId, ChangePinRequest request) {
        User user = userRepo.findById(userId)
                .orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "User not found"));
        if (!request.enablePin()) {
            user.setPin(null);
            user.setRequiresPin(false);
            user.setPinLocked(false);
        } else {
            user.setRequiresPin(true);
            user.setPinLocked(false);
            user.setPin(encoder.encode(request.pin()));
        }
        userRepo.save(user);
    }
}
