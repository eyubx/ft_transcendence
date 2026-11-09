package com.ordex.backend.account.api;

import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.ordex.backend.account.dto.profile.ProfileResponse;
import com.ordex.backend.account.service.ProfileService;

import io.swagger.v3.oas.annotations.tags.Tag;

import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.GetMapping;


@RestController 
@RequestMapping ("/api/profile")
@Tag(name = "Profile Controller", description = "operations related to the User by the user itself")
public class ProfileController {

    private final ProfileService profileService;

    
    public ProfileController(ProfileService profileService) {
        this.profileService = profileService;
    }


    @GetMapping("/")
    public ResponseEntity<ProfileResponse> me(Authentication authentication) {
        return ResponseEntity.ok(profileService.me(authentication));
    }
    
}
