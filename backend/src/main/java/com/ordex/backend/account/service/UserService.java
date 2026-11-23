package com.ordex.backend.account.service;

import java.time.Duration;
import java.time.Instant;
import java.util.List;
import java.util.HashMap;
import java.util.Map;
import org.springframework.data.domain.Sort;
import com.ordex.backend.account.dto.admin.ManagedUserResponse;
import com.ordex.backend.common.enums.UserRole;

import org.springframework.http.HttpStatus;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.transaction.support.TransactionSynchronization;
import org.springframework.transaction.support.TransactionSynchronizationManager;

import com.ordex.backend.account.dto.admin.CreateUserRequest;
import com.ordex.backend.account.dto.auth.SignupRequest;
import com.ordex.backend.account.dto.auth.SignupResponse;
import com.ordex.backend.common.entity.StaffAccount;
import com.ordex.backend.common.entity.User;
import com.ordex.backend.common.entity.UserProfile;
import com.ordex.backend.common.exception.ApiException;
import com.ordex.backend.common.exception.ApiValidationException;
import com.ordex.backend.common.repository.StaffAccountRepository;
import com.ordex.backend.common.repository.UserProfileRepository;
import com.ordex.backend.common.repository.UserRepository;

@Service
public class UserService {
    private final UserRepository userRepo;
    private final UserProfileRepository userProfileRepo;
    private final StaffAccountRepository staffAccountRepo;
    private final SecureTokenService secureTokenService;
    private final EmailService emailService;

    public UserService(UserRepository userRepo, UserProfileRepository userProfileRepo, StaffAccountRepository staffAccountRepo, SecureTokenService secureTokenService, EmailService emailService) {
        this.userRepo = userRepo;
        this.userProfileRepo = userProfileRepo;
        this.staffAccountRepo = staffAccountRepo;
        this.secureTokenService = secureTokenService;
        this.emailService = emailService;
    }

    @Transactional
    public SignupResponse signup(SignupRequest request) {
        validateIdentity(request.username(), request.email(), null);

        boolean firstUser = userRepo.count() == 0;
        User user = createAccount(request.username(), request.email(), request.firstname(), request.lastname(),
                firstUser ? UserRole.MANAGER : null);
        if (firstUser) {
            issueSetupLink(user);
        }
        return new SignupResponse(user.isPendingApproval());
    }

    @PreAuthorize("hasAuthority('MANAGER')")
    @Transactional
    public void createUser(CreateUserRequest req) {
        validateIdentity(req.username(), req.email(), null);
        User user = createAccount(req.username(), req.email(), req.firstname(), req.lastname(), req.role());
        issueSetupLink(user);
    }

    private User createAccount(String username, String email, String firstname, String lastname, UserRole role) {
        boolean pendingApproval = role == null;
        StaffAccount staffAccount = new StaffAccount();
        staffAccount.setRole(role);
        staffAccount.setEnabled(!pendingApproval);
        staffAccountRepo.save(staffAccount);

        User user = new User();
        user.setEmail(email);
        user.setUsername(username);
        user.setPendingApproval(pendingApproval);
        staffAccount.setUser(user);
        userRepo.save(user);

        UserProfile profile = new UserProfile();
        profile.setFirstName(firstname);
        profile.setLastName(lastname);
        staffAccount.setUserProfile(profile);
        userProfileRepo.save(profile);
        return user;
    }

    @PreAuthorize("hasAuthority('MANAGER')")
    @Transactional
    public ManagedUserResponse approveAccount(Long userId, UserRole role) {
        User user = findUserForUpdate(userId);
        if (!user.isPendingApproval()) {
            throw new ApiException(HttpStatus.CONFLICT, "This account no longer needs approval.");
        }
        user.getStaffAccount().setRole(role);
        user.getStaffAccount().setEnabled(true);
        user.setPendingApproval(false);
        issueSetupLink(user);
        return ManagedUserResponse.from(user);
    }

    @PreAuthorize("hasAuthority('MANAGER')")
    @Transactional
    public void onboardAccount(Long userId) {
        User user = findUserForUpdate(userId);
        requireApproval(user);
        user.setPassword(null);
        user.setPin(null);
        user.setRequiresPin(false);
        user.setPinLocked(false);
        user.clearTokens();
        issueSetupLink(user);
    }

    private void issueSetupLink(User user) {
        String token = secureTokenService.generate();
        user.setSetupToken(secureTokenService.hash(token));
        user.setSetupTokenExpiresAt(Instant.now().plus(Duration.ofHours(48)));

        String email = user.getEmail();
        String username = user.getUsername();
        TransactionSynchronizationManager.registerSynchronization(new TransactionSynchronization() {
            @Override
            public void afterCommit() {
                emailService.sendOnboardingLink(email, username, token);
            }
        });
    }

    @PreAuthorize("hasAuthority('MANAGER')")
    @Transactional
    public void deleteAccount(Long userId, Long actorId) {
        if (userId.equals(actorId)) {
            throw new ApiException(HttpStatus.CONFLICT, "You cannot delete your own account.");
        }
        User user = findUserForUpdate(userId);
        StaffAccount staffAccount = user.getStaffAccount();
        staffAccount.setEnabled(false);
        userRepo.delete(user);
        staffAccount.setUser(null);
    }

    @PreAuthorize("hasAuthority('MANAGER')")
    @Transactional(readOnly = true)
    public List<ManagedUserResponse> getAccounts() {
        return userRepo.findAll(Sort.by("id").descending()).stream().map(ManagedUserResponse::from).toList();
    }

    @PreAuthorize("hasAuthority('MANAGER')")
    @Transactional(readOnly = true)
    public ManagedUserResponse getAccount(Long userId) {
        return ManagedUserResponse.from(findUser(userId));
    }

    @PreAuthorize("hasAuthority('MANAGER')")
    @Transactional
    public ManagedUserResponse updateAccount(Long userId, CreateUserRequest req, Long actorId) {
        User user = findUserForUpdate(userId);
        requireApproval(user);
        if (userId.equals(actorId) && req.role() != UserRole.MANAGER) {
            throw new ApiException(HttpStatus.CONFLICT, "You cannot change your own manager role.");
        }
        validateIdentity(req.username(), req.email(), userId);
        user.setEmail(req.email());
        user.setUsername(req.username());
        user.getStaffAccount().setRole(req.role());
        UserProfile profile = user.getUserProfile();
        if (profile == null) {
            profile = new UserProfile();
            user.getStaffAccount().setUserProfile(profile);
        }
        profile.setFirstName(req.firstname());
        profile.setLastName(req.lastname());
        userProfileRepo.save(profile);
        return ManagedUserResponse.from(user);
    }

    private User findUser(Long userId) {
        return userRepo.findById(userId).orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "User not found"));
    }

    private User findUserForUpdate(Long userId) {
        return userRepo.findByIdForUpdate(userId)
                .orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "User not found"));
    }

    private void requireApproval(User user) {
        if (user.isPendingApproval()) {
            throw new ApiException(HttpStatus.CONFLICT, "Approve this account before managing its setup or details.");
        }
    }

    private void validateIdentity(String username, String email, Long userId) {
        long excludedId = userId == null ? -1L : userId;
        Map<String, String> errors = new HashMap<>();
        if (userRepo.existsByUsernameIgnoreCaseAndIdNot(username, excludedId)) {
            errors.put("username", "This username is already in use.");
        }
        if (userRepo.existsByEmailIgnoreCaseAndIdNot(email, excludedId)) {
            errors.put("email", "This email is already in use.");
        }
        if (!errors.isEmpty()) throw new ApiValidationException(errors);
    }

}
