package com.ordex.backend.account.service;

import com.ordex.backend.account.dto.auth.*;
import com.ordex.backend.common.entity.StaffAccount;
import com.ordex.backend.common.entity.User;
import com.ordex.backend.common.exception.ApiException;
import com.ordex.backend.common.repository.StaffAccountRepository;
import com.ordex.backend.common.repository.UserRepository;
import com.ordex.backend.common.service.LocalUploadService;

import org.jspecify.annotations.NonNull;
import org.springframework.security.core.Authentication;

import org.springframework.transaction.annotation.Transactional;

import org.springframework.http.HttpStatus;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.time.Instant;

@Service
public class AuthService {
    private static final int MAX_PIN_ATTEMPTS = 3;
    private final UserRepository userRepo;
    private final StaffAccountRepository staffAccountRepository;
    private final RefreshTokenService refreshTokenService;
    private final PasswordEncoder encoder;
    private final JwtService jwtService;
    private final String dummyHash;
    private final SecureTokenService secureTokenService;

    public AuthService(
            UserRepository userRepo,
            StaffAccountRepository staffAccountRepository,
            RefreshTokenService refreshTokenService,
            PasswordEncoder encoder,
            JwtService jwtService,
            SecureTokenService secureTokenService) {
        this.userRepo = userRepo;
        this.staffAccountRepository = staffAccountRepository;
        this.refreshTokenService = refreshTokenService;
        this.encoder = encoder;
        this.dummyHash = encoder.encode("/s/s/s/seee");
        this.jwtService = jwtService;
        this.secureTokenService = secureTokenService;
    }

    private void verifyPin(User user, String pin) {
        if (!user.isRequiresPin()) {
            System.out.println("User does not require a PIN or is not locked");
            return;
        }
        if (user.getFailedPinAttempts() >= MAX_PIN_ATTEMPTS) {
            throw new ApiException(HttpStatus.UNAUTHORIZED, "ACCOUNT_LOCKED");
        }
        if (pin == null || !encoder.matches(pin, user.getPin())) {
            user.setFailedPinAttempts(user.getFailedPinAttempts() + 1);
            throw new ApiException(HttpStatus.UNAUTHORIZED, "PIN_ERROR");
        }
        user.setFailedPinAttempts(0);
    }

    @Transactional
    public TokenResponse login(LoginRequest req) {
        String identifier = req.username().trim();
        User user = userRepo.findByUsernameIgnoreCaseOrEmailIgnoreCase(identifier, identifier)
                .orElseThrow(() -> new ApiException(HttpStatus.UNAUTHORIZED, "USER_NOT_FOUND"));
        StaffAccount staffAccount = staffAccountRepository.findByUserId(user.getId())
                .orElseThrow(() -> new ApiException(HttpStatus.UNAUTHORIZED, "USER_NOT_FOUND"));
        if (!staffAccount.isEnabled()) {
            throw new ApiException(HttpStatus.UNAUTHORIZED, "INACTIVE_ACCOUNT");
        }
        String hash = (user.getPassword() != null) ? user.getPassword() : dummyHash;
        boolean passwordOk = encoder.matches(req.password(), hash);
        if (!passwordOk || !user.isOnboarded()) {
            throw new ApiException(HttpStatus.UNAUTHORIZED, "Invalid credentials");
        }
        user.setFailedPinAttempts(0);
        return getTokenResponse(user);
    }

    @Transactional 
    public LoginResponse refresh(String refreshToken, Long userId) {
        User user = refreshTokenService.validateAndGetUser(refreshToken, userId);
        String jwtToken = jwtService.generateAccessToken(user.getId(), user.getStaffAccount().getRole());
        String avatarUrl = LocalUploadService.buildPublicUrl("avatars", user.getUserProfile().getAvatarPath());
        return new LoginResponse(
                user.getId(),
                user.getUserProfile().getFirstName(),
                user.getUserProfile().getLastName(),
                user.getUsername(),
                user.getEmail(),
                avatarUrl,
                user.getStaffAccount().getRole(),
                jwtToken,
                user.isRequiresPin(),
                user.isPinLocked());
    }

    @Transactional
    public void logout(String refreshToken) {
        refreshTokenService.invalidateToken(refreshToken);
    }

    public VerifyOnboardingResponse verifyOnboarding(String token) {
        String hashedToken = secureTokenService.hash(token);
        // System.out.println("hashedToken " + hashedToken + " token " + token);
        User user = userRepo.findBySetupToken(hashedToken)
                .orElseThrow(() -> new ApiException(HttpStatus.UNAUTHORIZED, "INVALID_TOKEN"));

        System.out.println("expiresAt " + user.getSetupTokenExpiresAt() + " now " + Instant.now());
        if (user.isOnboarded())
            throw new ApiException(HttpStatus.UNAUTHORIZED, "UNAUTHORIZED");

        if (user.getSetupTokenExpiresAt().isBefore(Instant.now())) {
            throw new ApiException(HttpStatus.NOT_FOUND, "INVALID_TOKEN");
        }

        return new VerifyOnboardingResponse(
                token);
    }

    @Transactional
    public TokenResponse completeOnboarding(CompleteOnboardingRequest request) {
        String hashedToken = secureTokenService.hash(request.token());
        User user = userRepo.findBySetupToken(hashedToken)
                .orElseThrow(() -> new ApiException(HttpStatus.UNAUTHORIZED, "INVALID_CREDENTIALS"));
        StaffAccount staffAccount = staffAccountRepository.findByUserId(user.getId())
                .orElseThrow(() -> new ApiException(HttpStatus.UNAUTHORIZED, "INVALID_ACCOUNT"));
        if (!staffAccount.isEnabled()) {
            throw new ApiException(HttpStatus.UNAUTHORIZED, "INACTIVE_ACCOUNT");
        }
        if (user.getSetupTokenExpiresAt().isBefore(Instant.now())) {
            throw new ApiException(HttpStatus.NOT_FOUND, "INVALID_TOKEN");
        }
        user.setPassword(encoder.encode(request.password()));
        user.setFailedPinAttempts(0);
        user.setSetupToken(null);
        user.setSetupTokenExpiresAt(null);

        return getTokenResponse(user);
    }

    @NonNull
    private TokenResponse getTokenResponse(User user) {
        user.setPinLocked(false);
        String jwtToken = jwtService.generateAccessToken(user.getId(), user.getStaffAccount().getRole());
        String refreshToken = refreshTokenService.create(user);
        return new TokenResponse(
                new LoginResponse(
                        user.getId(),
                        user.getUserProfile().getFirstName(),
                        user.getUserProfile().getLastName(),
                        user.getUsername(),
                        user.getEmail(),
                        LocalUploadService.buildPublicUrl("avatars", user.getUserProfile().getAvatarPath()),
                        user.getStaffAccount().getRole(),
                        jwtToken,
                        user.isRequiresPin(),
                        user.isPinLocked()),
                refreshToken);
    }

    @Transactional
    public void lock(Authentication authentication) {
        User user = userRepo.findById(Long.parseLong(authentication.getName()))
                .orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "User not found"));
        if (!user.isRequiresPin() || user.isPinLocked())
            throw new ApiException(HttpStatus.FORBIDDEN, "Feature not available or already locked");
        user.setPinLocked(true);
    }

    @Transactional(noRollbackFor = ApiException.class)
    public void unlock(Authentication authentication, String pin) {
        User user = userRepo.findById(Long.parseLong(authentication.getName()))
                .orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "User not found"));
        verifyPin(user, pin);
        user.setPinLocked(false);
    }

    @Transactional(noRollbackFor = ApiException.class)
    public TokenResponse switchAccount(String rawToken, Long userId, String pin) {
        User user = refreshTokenService.validateAndGetUser(rawToken, userId);
        verifyPin(user, pin);
        refreshTokenService.invalidateToken(rawToken);
        return getTokenResponse(user);
    }

}
