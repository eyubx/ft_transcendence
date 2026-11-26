package com.ordex.backend.account.api;

import com.ordex.backend.account.dto.auth.*;

import io.swagger.v3.oas.annotations.tags.Tag;

import java.time.Duration;
import java.util.Arrays;

import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseCookie;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.security.core.Authentication;

import com.ordex.backend.account.service.AuthService;
import com.ordex.backend.account.service.CookieService;
import com.ordex.backend.account.service.UserService;
import com.ordex.backend.common.security.JwtProperties;

import jakarta.servlet.http.Cookie;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.validation.Valid;


@Tag(name = "Authentication Controller", description = "operations related to authentication")
@RestController
@RequestMapping("/api/auth")
public class AuthController {

    private final AuthService authService;
    private final JwtProperties jwtProps;
    private final CookieService cookieService;
    private final UserService userService;

    public AuthController(AuthService authService, JwtProperties jwtProps, CookieService cookieService,
            UserService userService) {
        this.authService = authService;
        this.jwtProps = jwtProps;
        this.cookieService = cookieService;
        this.userService = userService;
    }

    @PostMapping("/signup")
    public ResponseEntity<SignupResponse> signup(@Valid @RequestBody SignupRequest request) {
        return ResponseEntity.status(HttpStatus.CREATED).body(userService.signup(request));
    }

    @PostMapping("/login")
    public ResponseEntity<LoginResponse> login(@Valid @RequestBody LoginRequest request) {
        TokenResponse tokenResponse = authService.login(request);
        ResponseCookie cookie = cookieService.create(
                tokenResponse.res().id(),
                tokenResponse.refreshToken(),
                request.rememberMe() ? jwtProps.refreshTokenTtl() : Duration.ofDays(1));
        return ResponseEntity.ok()
                .header(HttpHeaders.SET_COOKIE, cookie.toString())
                .body(tokenResponse.res());
    }

    @PostMapping("/refresh")
    public ResponseEntity<LoginResponse> refresh(@Valid @RequestBody UserIdRequest body, HttpServletRequest req) {
        return ResponseEntity.ok(
                authService.refresh(readRefreshCookie(req, body.userId()), body.userId())
            );
    }

    @PostMapping("/logout")
    public ResponseEntity<Void> logout(@Valid @RequestBody UserIdRequest body, HttpServletRequest req) {
        authService.logout(readRefreshCookie(req, body.userId()));
        ResponseCookie cookie = cookieService.create(body.userId(), "", Duration.ZERO);
        return ResponseEntity.noContent()
                .header(HttpHeaders.SET_COOKIE, cookie.toString())
                .build();
    }

    @PostMapping("/onboarding/verify")
    public ResponseEntity<VerifyOnboardingResponse> verifyOnboarding(@Valid @RequestBody VerifyOnboardingRquest req) {
        return ResponseEntity.ok(authService.verifyOnboarding(req.token()));
    }

    @PostMapping("/onboarding/complete")
    public ResponseEntity<?> completeOnboarding(@Valid @RequestBody CompleteOnboardingRequest request) {
        TokenResponse tokenResponse = authService.completeOnboarding(request);
        ResponseCookie cookie = cookieService.create(
                tokenResponse.res().id(),
                tokenResponse.refreshToken(),
                jwtProps.refreshTokenTtl());
        return ResponseEntity.ok()
                .header(HttpHeaders.SET_COOKIE, cookie.toString())
                .body(tokenResponse.res());
    }

    @PostMapping("/lock")
    public ResponseEntity<Void> lock(Authentication authentication) {
        authService.lock(authentication);
        return ResponseEntity.noContent().build();
    }

    @PostMapping("/unlock")
    public ResponseEntity<Void> unlock(@Valid @RequestBody UnlockRequest request, Authentication authentication) {
        authService.
                unlock(authentication, request.pin());
        return ResponseEntity.noContent().build();
    }

    @PostMapping("/switch")
    public ResponseEntity<LoginResponse> switchAccount(@Valid @RequestBody SwitchAccountRequest body, HttpServletRequest req) {
        TokenResponse tr = authService.switchAccount(readRefreshCookie(req, body.userId()), body.userId(), body.pin());
        ResponseCookie cookie = cookieService.create(tr.res().id(), tr.refreshToken(), jwtProps.refreshTokenTtl());
        return ResponseEntity.ok()
        .header(HttpHeaders.SET_COOKIE, cookie.toString()).body(tr.res());
    }

    private String readRefreshCookie(HttpServletRequest req, long userId) {
        if (req.getCookies() == null) return null;
        String name = CookieService.name(userId);
        return Arrays.stream(req.getCookies())
            .filter(c -> c.getName().equals(name))
            .map(Cookie::getValue).findFirst().orElse(null);
    }

}
