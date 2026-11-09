package com.ordex.backend.account.service;

import com.ordex.backend.account.dto.admin.CreateUserRequest;
import com.ordex.backend.common.entity.User;
import com.ordex.backend.common.exception.ApiException;
import com.ordex.backend.common.repository.UserRepository;
import org.springframework.http.HttpStatus;

import java.time.Duration;
import java.time.Instant;

import org.springframework.stereotype.Service;

@Service 
public class UserService {
    private final UserRepository userRepo;
    private final SecureTokenService secureTokenService;

    public UserService(UserRepository userRepo, SecureTokenService secureTokenService) {
        this.userRepo = userRepo;
        this.secureTokenService = secureTokenService;
    }

    public String createUser(CreateUserRequest req) {
        User user = new User();
        user.setFirstName(req.firstname());
        user.setLastName(req.lastname());
        user.setEmail(req.email());
        user.setUsername(req.username());
        user.setRole(req.role());
        String onboardingToken = secureTokenService.generate();
        user.setSetupToken(secureTokenService.hash(onboardingToken));
        user.setSetupTokenExpiresAt(
            Instant.now().plus(Duration.ofHours(48))
        );
        userRepo.save(user);

        // send to email actually and change this to void
        return onboardingToken;
    }

    public String onboardAccount(Long userId) {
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
        // send to email actually and change this to void
        return onboardingToken;
    }
}
