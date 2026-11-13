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

import com.ordex.backend.account.dto.admin.CreateUserRequest;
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

    @PreAuthorize("hasAuthority('MANAGER')")
    @Transactional
    public void createUser(CreateUserRequest req) {
        validateIdentity(req, null);

        StaffAccount staffAccount = new StaffAccount();
        staffAccount.setRole(req.role());
        staffAccountRepo.save(staffAccount);

        User user = new User();
        user.setEmail(req.email());
        user.setUsername(req.username());
        String onboardingToken = secureTokenService.generate();
        user.setSetupToken(secureTokenService.hash(onboardingToken));
        user.setSetupTokenExpiresAt(
            Instant.now().plus(Duration.ofHours(48))
        );
        user.setStaffAccount(staffAccount);
        userRepo.save(user);

        UserProfile userProfile = new UserProfile();
        userProfile.setFirstName(req.firstname());
        userProfile.setLastName(req.lastname());
        userProfile.setStaffAccount(staffAccount);
        userProfileRepo.save(userProfile);

        staffAccount.setUser(user);
        staffAccount.setUserProfile(userProfile);


        emailService.sendOnboardingLink(user.getEmail(), user.getUsername(), onboardingToken);
    }


    @PreAuthorize("hasAuthority('MANAGER')")
    @Transactional
    public void onboardAccount(Long userId) {
        User user = userRepo.findById(userId).orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "User not found"));
        String onboardingToken = secureTokenService.generate();
        user.setSetupToken(secureTokenService.hash(onboardingToken));
        user.setSetupTokenExpiresAt(
            Instant.now().plus(Duration.ofHours(48))
        );
        user.setPassword(null);
        user.setPin(null);
        user.setRequiresPin(false);
        user.setPinLocked(false);
        emailService.sendOnboardingLink(user.getEmail(), user.getUsername(), onboardingToken);
    }

    @PreAuthorize("hasAuthority('MANAGER')")
    @Transactional
    public void deleteAccount(Long userId, Long actorId) {
        if (userId.equals(actorId)) {
            throw new ApiException(HttpStatus.CONFLICT, "You cannot delete your own account.");
        }
        StaffAccount staffAccount = staffAccountRepo.findByUserId(userId).orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "User not found account not found"));
        // Retain the staff record and profile used by historical orders and sessions.
        staffAccount.setEnabled(false);
        userRepo.deleteById(userId);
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
        User user = findUser(userId);
        if (userId.equals(actorId) && req.role() != UserRole.MANAGER) {
            throw new ApiException(HttpStatus.CONFLICT, "You cannot change your own manager role.");
        }
        validateIdentity(req, userId);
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

    private void validateIdentity(CreateUserRequest req, Long userId) {
        Map<String, String> errors = new HashMap<>();
        if (userRepo.existsByUsernameIgnoreCaseAndIdNot(req.username(), userId == null ? -1L : userId)) {
            errors.put("username", "This username is already in use.");
        }
        if (userRepo.existsByEmailIgnoreCaseAndIdNot(req.email(), userId == null ? -1L : userId)) {
            errors.put("email", "This email is already in use.");
        }
        if (!errors.isEmpty()) throw new ApiValidationException(errors);
    }

}
