package com.ordex.backend.account.api;

import com.ordex.backend.account.dto.profile.ChangePasswordRequest;
import com.ordex.backend.account.dto.profile.ChangePinRequest;
import com.ordex.backend.account.dto.profile.ProfileResponse;
import com.ordex.backend.account.dto.profile.PeopleSearchResponse;
import com.ordex.backend.account.dto.profile.UpdateProfileRequest;
import com.ordex.backend.account.dto.profile.UploadAvatar;
import com.ordex.backend.common.exception.ApiException;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import com.ordex.backend.account.service.ProfileService;

import io.swagger.v3.oas.annotations.tags.Tag;

import org.springframework.http.ResponseEntity;

import java.io.IOException;
import java.util.List;


@RestController 
@RequestMapping ("/api/profile")
@Tag(name = "Profile Controller", description = "operations related to the User by the user itself")
public class ProfileController {

    private final ProfileService profileService;

    
    public ProfileController(ProfileService profileService) {
        this.profileService = profileService;
    }

    @GetMapping()
    public ResponseEntity<ProfileResponse> me(@AuthenticationPrincipal Long userId) {
        return ResponseEntity.ok(profileService.getPublicProfile(userId));
    }


    @PutMapping()
    public ResponseEntity<ProfileResponse> updateProfile(@AuthenticationPrincipal Long userId,
            @Valid @RequestBody UpdateProfileRequest request) {
        profileService.updateProfile(userId, request);
        return ResponseEntity.ok(profileService.getPublicProfile(userId));
    }

    @GetMapping("/{userId}")
    public ResponseEntity<ProfileResponse> getPublicProfile(@PathVariable Long userId) {
        return ResponseEntity.ok(profileService.getPublicProfile(userId));
    }

    @GetMapping("/search")
    public ResponseEntity<List<PeopleSearchResponse>> searchPeople(
            @RequestParam(defaultValue = "") String q) {
        return ResponseEntity.ok(profileService.searchPeople(q));
    }

    @PostMapping(value = "/avatar", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    public ResponseEntity<ProfileResponse> updateAvatar(
            @AuthenticationPrincipal Long userId,
            @Valid @ModelAttribute UploadAvatar request
    ) {
        try {
            profileService.uploadAvatar(userId, request);
        } 
        catch (IllegalArgumentException e) {
            throw new ApiException(HttpStatus.BAD_REQUEST, e.getMessage());
        }
        catch (IOException e) {
            throw new ApiException(HttpStatus.INTERNAL_SERVER_ERROR, "Internal server error while uploading.");
        }
        return ResponseEntity.ok(profileService.getPublicProfile(userId));
    }

    @PostMapping("/change-password")
    public ResponseEntity<?> changePassword(@AuthenticationPrincipal Long userId, @Valid @RequestBody ChangePasswordRequest request) {
        profileService.changePassword(userId, request);
        return ResponseEntity.ok().build();
    }

    @PostMapping("/change-pin")
    public ResponseEntity<?> changePin(@AuthenticationPrincipal Long userId, @Valid @RequestBody ChangePinRequest request) {
        profileService.changePin(userId, request);
        return ResponseEntity.ok().build();
    }

}
