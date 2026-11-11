package com.ordex.backend.account.service;

import com.ordex.backend.account.dto.profile.ChangePasswordRequest;
import com.ordex.backend.account.dto.profile.ChangePinRequest;
import com.ordex.backend.account.dto.profile.ProfileResponse;
import com.ordex.backend.account.dto.profile.UploadAvatar;
import com.ordex.backend.common.entity.User;
import com.ordex.backend.common.exception.ApiException;
import com.ordex.backend.common.repository.UserRepository;
import com.ordex.backend.common.service.LocalUploadService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.io.IOException;

@Service
public class ProfileService {

    private final UserRepository userRepo;
    private final PasswordEncoder encoder;
    private final LocalUploadService localUploadService;

    public ProfileService(UserRepository userRepo, PasswordEncoder encoder, LocalUploadService localUploadService) {
        this.userRepo = userRepo;
        this.encoder = encoder;
        this.localUploadService = localUploadService;
    }

    public ProfileResponse me(Long userId) {
        User user = userRepo.findById(userId)
                .orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "User not found"));
        return new ProfileResponse(
                user.getUsername(),
                user.getStaffAccount().getRole(),
                user.getUserProfile().getAvatarPath(),
                user.getUserProfile().getFirstName(),
                user.getUserProfile().getLastName()
        );
    }


    public void changePassword(Long userId, ChangePasswordRequest request) {
        User user = userRepo.findById(userId)
                .orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "User not found"));

        if (!encoder.matches(request.oldPassword(), user.getPassword())) {
            throw new ApiException(HttpStatus.BAD_REQUEST, "Old password is incorrect");
        }

        if (!request.password().equals(request.confirmPassword())) {
            throw new ApiException(HttpStatus.BAD_REQUEST, "New password and confirm password do not match");
        }

        user.setPassword(encoder.encode(request.password()));
        userRepo.save(user);
    }

    public void uploadAvatar(Long userId, @Valid UploadAvatar request) throws IOException {
        User user = userRepo.findById(userId)
                .orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "User not found"));
        System.out.println("Uploading....");
        String newAvatarFileName = localUploadService.replaceAvatar(request.avatar(), user.getUserProfile().getAvatarPath());
        System.out.println("Uploaded....");
        user.getUserProfile().setAvatarPath(newAvatarFileName);
        userRepo.save(user);
    }

    public void changePin(Long userId, @Valid ChangePinRequest request) {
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
