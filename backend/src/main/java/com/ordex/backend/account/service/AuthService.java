package com.ordex.backend.account.service;

import com.ordex.backend.account.dto.auth.*;
import com.ordex.backend.common.entity.User;
import com.ordex.backend.common.exception.ApiException;
import com.ordex.backend.common.repository.UserRepository;
import org.springframework.security.core.Authentication;

import jakarta.transaction.Transactional;

import org.springframework.http.HttpStatus;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.time.Instant;

@Service
public class AuthService {
    private final UserRepository userRepo;
    private final RefreshTokenService refreshTokenService;
    private final PasswordEncoder encoder;
    private final JwtService jwtService;
    private final String dummyHash;
    private final SecureTokenService secureTokenService;

    public AuthService(UserRepository userRepo, RefreshTokenService refreshTokenService, PasswordEncoder encoder,
            JwtService jwtService, SecureTokenService secureTokenService) {
        this.userRepo = userRepo;
        this.refreshTokenService = refreshTokenService;
        this.encoder = encoder;
        this.dummyHash = encoder.encode("/s/s/s/seee");
        this.jwtService = jwtService;
        this.secureTokenService = secureTokenService;
    }

    @Transactional
    public TokenResponse login(LoginRequest req) {
        String identifier = req.username().trim();
        User user = userRepo.findByUsernameIgnoreCaseOrEmailIgnoreCase(identifier, identifier)
                .orElse(null);
        String hash = (user != null && user.getPassword() != null) ? user.getPassword() : dummyHash;
        boolean passwordOk = encoder.matches(req.password(), hash);
        if (user == null || !passwordOk || !user.isEnabled() || !user.isOnboarded()) {
            throw new ApiException(HttpStatus.UNAUTHORIZED, "Invalid credentials");
        }
        user.setFailedPinAttempts(0);
        user.setPinLocked(false);
        String jwtToken = jwtService.generateAccessToken(user.getId(), user.getRole());
        String refreshToken = refreshTokenService.create(user);

        return new TokenResponse(
                new LoginResponse(user.getId(), user.getUsername(), user.getEmail(), user.getRole(), jwtToken, user.isPinLocked()),
                refreshToken);
    }

    @Transactional
    public LoginResponse refresh(String refreshToken) {
        User user = refreshTokenService.validateAndGetUser(refreshToken);
        String jwtToken = jwtService.generateAccessToken(user.getId(), user.getRole());
        return new LoginResponse(
                user.getId(),
                user.getUsername(),
                user.getEmail(),
                user.getRole(),
                jwtToken,
                user.isPinLocked()
            );
    }

    public void logout(String refreshToken) {
        refreshTokenService.invalidateToken(refreshToken);
    }

    public VerifyOnboardingResponse verifyOnboarding(String onboardingToken) {
        String hashedToken = secureTokenService.hash(onboardingToken);
        User user = userRepo.findBySetupToken(hashedToken)
                .orElseThrow(() -> new ApiException(HttpStatus.UNAUTHORIZED, "INVALID_CREDENTIALS"));

        if (user.isOnboarded())
            throw new ApiException(HttpStatus.UNAUTHORIZED, "UNAUTHORIZED");

        if (user.getSetupTokenExpiresAt().isAfter(Instant.now()))
            throw new ApiException(HttpStatus.NOT_FOUND, "INVALID_TOKEN");

        return new VerifyOnboardingResponse(
                user.isRequiresPin(),
                onboardingToken);
    }

    @Transactional
    public TokenResponse completeOnboarding(CompleteOnboardingRequest request) {
        String hashedToken = secureTokenService.hash(request.token());
        User user = userRepo.findBySetupToken(hashedToken)
                .orElseThrow(() -> new ApiException(HttpStatus.UNAUTHORIZED, "INVALID_CREDENTIALS"));
        if (!user.isEnabled())
            throw new ApiException(HttpStatus.UNAUTHORIZED, "INACTIVE_ACCOUNT");
        user.setPassword(encoder.encode(request.password()));
        if (user.isRequiresPin()) {
            if (request.pin() == null)
                throw new ApiException(HttpStatus.BAD_REQUEST, "PIN_REQUIRED");
            user.setPin(encoder.encode(request.pin()));
        }
        user.setFailedPinAttempts(0);
        user.setPinLocked(false);
        user.setSetupToken(null);
        user.setSetupTokenExpiresAt(null);

        String jwtToken = jwtService.generateAccessToken(user.getId(), user.getRole());
        String refreshToken = refreshTokenService.create(user);

        return new TokenResponse(
                new LoginResponse(user.getId(), user.getUsername(), user.getEmail(), user.getRole(), jwtToken, user.isPinLocked()),
                refreshToken);
    }

    public AuthenticatedResponse me(Authentication authentication) {
        User user = userRepo.findById(Long.parseLong(authentication.getName()))
                .orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "User not found"));

        return new AuthenticatedResponse(user.getId(), user.getUsername(), user.getEmail(), user.getRole());
    }

    public void lock(Authentication authentication) {
        User user = userRepo.findById(Long.parseLong(authentication.getName()))
                .orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "User not found"));
        if (!user.isRequiresPin() || user.isPinLocked())
            return ;
        user.setPinLocked(true);
    }

    public void unlock(Authentication authentication, String pin) {
        User user = userRepo.findById(Long.parseLong(authentication.getName()))
                .orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "User not found"));
        if (!user.isRequiresPin() || !user.isPinLocked())
            return ;
        if (user.getFailedPinAttempts() == 3)
            throw new ApiException(HttpStatus.UNAUTHORIZED, "ACCOUNT_LOCKED");
        boolean pinOk = encoder.matches(pin, user.getPin());
        if (!pinOk) {
            user.setFailedPinAttempts(user.getFailedPinAttempts() + 1);
            throw new ApiException(HttpStatus.UNAUTHORIZED, "PIN_ERROR");
        }
        user.setFailedPinAttempts(0);
        user.setPinLocked(false);
    }

}
