package com.ordex.backend.account.service;

import com.ordex.backend.account.dto.admin.CreateUserRequest;
import com.ordex.backend.common.entity.User;
import com.ordex.backend.common.repository.UserRepository;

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

    public String createUser(CreateUserRequest dtoUser) {
        User user = new User();
        user.setEmail(dtoUser.email());
        user.setUsername(dtoUser.username());
        user.setRole(dtoUser.role());
        user.setRequiresPin(true);
        String onboardingToken = secureTokenService.generate();
        user.setSetupToken(secureTokenService.hash(onboardingToken));
        user.setSetupTokenExpiresAt(
            Instant.now().plus(Duration.ofHours(48))
        );
        userRepo.save(user);

        return onboardingToken;
    }
}
