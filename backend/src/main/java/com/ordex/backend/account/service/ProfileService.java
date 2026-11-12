package com.ordex.backend.account.service;

import org.springframework.http.HttpStatus;
import org.springframework.security.core.Authentication;
import org.springframework.stereotype.Service;

import com.ordex.backend.account.dto.profile.ProfileResponse;
import com.ordex.backend.common.entity.User;
import com.ordex.backend.common.exception.ApiException;
import com.ordex.backend.common.repository.UserRepository;

@Service
public class ProfileService {

    private final UserRepository userRepo;

    public ProfileService(UserRepository userRepo) {
        this.userRepo = userRepo;
    }

    public ProfileResponse me(Authentication authentication) {
        User user = userRepo.findById(Long.parseLong(authentication.getName()))
                .orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "User not found"));
        return new ProfileResponse(
                user.getUserProfile().getFirstName(),
                user.getUserProfile().getLastName()
        );
    }
}
