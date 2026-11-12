package com.ordex.backend.account.service;

import java.io.IOException;
import java.time.Duration;
import java.util.List;
import java.util.Locale;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpStatus;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.ordex.backend.account.dto.profile.ChangePasswordRequest;
import com.ordex.backend.account.dto.profile.ChangePinRequest;
import com.ordex.backend.account.dto.profile.ProfileResponse;
import com.ordex.backend.account.dto.profile.PeopleSearchResponse;
import com.ordex.backend.account.dto.profile.UploadAvatar;
import com.ordex.backend.common.entity.User;
import com.ordex.backend.common.exception.ApiException;
import com.ordex.backend.common.repository.UserRepository;
import com.ordex.backend.common.service.LocalUploadService;

@Service
public class ProfileService {

    @Value("${app.jwt.access-token-ttl}")
    private Duration jwtDuration;
    private final UserRepository userRepo;
    private final PasswordEncoder encoder;
    private final LocalUploadService localUploadService;

    public ProfileService(UserRepository userRepo, PasswordEncoder encoder, LocalUploadService localUploadService) {
        this.userRepo = userRepo;
        this.encoder = encoder;
        this.localUploadService = localUploadService;
    }

    public ProfileResponse getPublicProfile(Long userId) {
        User user = userRepo.findById(userId)
                .orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "User not found"));
        String fullAvatarUrl = LocalUploadService.buildPublicUrl("avatars", user.getUserProfile().getAvatarPath());
        boolean isOnline = user.isOnline(jwtDuration);
        return new ProfileResponse(
                user.getId(),
                user.getUsername(),
                user.getEmail(),
                user.getStaffAccount().getRole(),
                fullAvatarUrl,
                user.getUserProfile().getFirstName(),
                user.getUserProfile().getLastName(),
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
                        user.getUsername(), LocalUploadService.buildPublicUrl("avatars", user.getUserProfile().getAvatarPath())))
                .toList();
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

    public void uploadAvatar(Long userId, UploadAvatar request) throws IOException {
        User user = userRepo.findById(userId)
                .orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "User not found"));
        // System.out.println("Uploading....");
        String newAvatarFileName = localUploadService.replaceAvatar(request.avatar(), user.getUserProfile().getAvatarPath());
        // System.out.println("Uploaded....");
        user.getUserProfile().setAvatarPath(newAvatarFileName);
        userRepo.save(user);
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
