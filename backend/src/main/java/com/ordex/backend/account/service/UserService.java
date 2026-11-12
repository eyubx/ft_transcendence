package com.ordex.backend.account.service;

import java.time.Duration;
import java.time.Instant;

import org.springframework.http.HttpStatus;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.ordex.backend.account.dto.admin.CreateUserRequest;
import com.ordex.backend.common.entity.StaffAccount;
import com.ordex.backend.common.entity.User;
import com.ordex.backend.common.entity.UserProfile;
import com.ordex.backend.common.exception.ApiException;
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
    public void deleteAccount(Long userId) {
        StaffAccount staffAccount = staffAccountRepo.findByUserId(userId).orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "User not found account not found"));
        userRepo.deleteById(userId);
    }


}
