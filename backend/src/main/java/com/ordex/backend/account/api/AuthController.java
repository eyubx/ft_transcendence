package com.ordex.backend.account.api;


import com.ordex.backend.account.dto.auth.*;

import io.jsonwebtoken.Jwt;
import io.swagger.v3.oas.annotations.tags.Tag;

import java.time.Duration;

import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseCookie;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;
import org.springframework.security.core.Authentication;

import com.ordex.backend.account.service.AuthService;
import com.ordex.backend.account.service.CookieService;
import com.ordex.backend.common.security.JwtProperties;

import jakarta.validation.Valid;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;





@Tag(name = "Authentication Controller", description = "operations related to authentication")
@RestController
@RequestMapping("/api/auth")
public class AuthController {

    private final AuthService authService;
    private final JwtProperties jwtProps;
    private final CookieService cookieService;

    public AuthController (AuthService authService, JwtProperties jwtProps, CookieService cookieService) {
        this.authService = authService;
        this.jwtProps = jwtProps;
        this.cookieService = cookieService;
    }
    
    @PostMapping("/login")
    public ResponseEntity<LoginResponse> login(@Valid @RequestBody LoginRequest request) {
        TokenResponse tokenResponse = authService.login(request);
        ResponseCookie cookie = cookieService.returnCookie(
                    tokenResponse.refreshToken(), 
                    jwtProps.refreshTokenTtl()
        );

        return ResponseEntity.ok()
            .header(HttpHeaders.SET_COOKIE, cookie.toString())
            .body(tokenResponse.res());
    }

    @PostMapping("/refresh")
    public ResponseEntity<LoginResponse> refresh(@CookieValue(name="refreshtoken", required = false) String refreshToken) {
        return ResponseEntity.ok(
            authService.refresh(refreshToken)
        );
    }
    
    @PostMapping("/logout")
    public ResponseEntity<Void> logout(@CookieValue(name="refreshtoken", required = false) String refreshToken) {
        authService.logout(refreshToken);
        ResponseCookie cookie = cookieService.returnCookie("",Duration.ZERO);
        return ResponseEntity.noContent()
            .header(HttpHeaders.SET_COOKIE, cookie.toString())
            .build();
    }

    // later change to post (from reactjs to post method for security/logs reasons)
    @GetMapping("/onboarding")
    public ResponseEntity<VerifyOnboardingResponse> verifyOnboarding(@RequestParam("token") String onboardingToken) {
        return ResponseEntity.ok(authService.verifyOnboarding(onboardingToken));
    }

    @PostMapping("/onboarding/complete")
    public ResponseEntity<LoginResponse> completeOnboarding(@Valid @RequestBody CompleteOnboardingRequest request) {
        TokenResponse tokenResponse = authService.completeOnboarding(request);
        ResponseCookie cookie = cookieService.returnCookie(
                    tokenResponse.refreshToken(), 
                    jwtProps.refreshTokenTtl()
        );
        return ResponseEntity.ok()
                .header(HttpHeaders.SET_COOKIE, cookie.toString())
                .body(tokenResponse.res());
    }

    @GetMapping("/me")
    public ResponseEntity<AuthenticatedResponse> me(Authentication authentication) {
        return ResponseEntity.ok(authService.me(authentication));
    }

    @PostMapping("/lock")
    public ResponseEntity<Void> lock(Authentication authentication) {
        authService.lock(authentication);
        return ResponseEntity.noContent().build();
    }

    @PostMapping("/unlock")
    public ResponseEntity<Void> unlock(@Valid @RequestBody UnlockRequest request, Authentication authentication) {
        authService.unlock(authentication, request.pin());
        return ResponseEntity.noContent().build();
    }


    

}
