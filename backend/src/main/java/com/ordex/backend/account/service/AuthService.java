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
    private final SecureTokenService secureTokenService;
    private final LocalUploadService localUploadService;

    public AuthService(
            UserRepository userRepo,
            StaffAccountRepository staffAccountRepository,
            RefreshTokenService refreshTokenService,
            PasswordEncoder encoder,
            JwtService jwtService,
            SecureTokenService secureTokenService,
            LocalUploadService localUploadService) {
        this.userRepo = userRepo;
        this.staffAccountRepository = staffAccountRepository;
        this.refreshTokenService = refreshTokenService;
        this.encoder = encoder;
        this.jwtService = jwtService;
        this.secureTokenService = secureTokenService;
        this.localUploadService = localUploadService;
    }

    private void verifyPin(User user, String pin) {
        if (!user.isRequiresPin()) {
            return;
        }
        if (user.getFailedPinAttempts() >= MAX_PIN_ATTEMPTS) {
            throw new ApiException(HttpStatus.UNAUTHORIZED, "ACCOUNT_LOCKED");
        }
        if (pin == null || !encoder.matches(pin, user.getPin())) {
            user.setFailedPinAttempts(user.getFailedPinAttempts() + 1);
            if (user.getFailedPinAttempts() >= MAX_PIN_ATTEMPTS) {
                throw new ApiException(HttpStatus.UNAUTHORIZED, "ACCOUNT_LOCKED");
            }
            throw new ApiException(HttpStatus.UNAUTHORIZED, "PIN_ERROR");
        }
        user.setFailedPinAttempts(0);
    }

    @Transactional
    public TokenResponse login(LoginRequest req) {
        String identifier = req.username().trim();
        User user = userRepo.findByUsernameIgnoreCaseOrEmailIgnoreCase(identifier, identifier)
                .orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "No user found with this informations!"));
        StaffAccount staffAccount = staffAccountRepository.findByUserId(user.getId())
                .orElseThrow(() -> new ApiException(HttpStatus.UNAUTHORIZED, "No active login exists."));
        if (user.isPendingApproval() || !staffAccount.isEnabled() || staffAccount.getRole() == null) {
            throw new ApiException(HttpStatus.UNAUTHORIZED, "No active account exists");
        }
        boolean passwordOk = encoder.matches(req.password(), user.getPassword());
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
        String avatarUrl = localUploadService.buildPublicUrl("avatars", user.getUserProfile().getAvatarPath());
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

    @Transactional(readOnly = true)
    public VerifyOnboardingResponse verifyOnboarding(String token) {
        User user = userRepo.findBySetupToken(secureTokenService.hash(token))
                .orElseThrow(() -> new ApiException(HttpStatus.UNAUTHORIZED, "INVALID_TOKEN"));
        validateSetupLink(user);
        return new VerifyOnboardingResponse(token);
    }

    @Transactional
    public TokenResponse completeOnboarding(CompleteOnboardingRequest request) {
        String hashedToken = secureTokenService.hash(request.token());
        User user = userRepo.findBySetupTokenForUpdate(hashedToken)
                .orElseThrow(() -> new ApiException(HttpStatus.UNAUTHORIZED, "INVALID_CREDENTIALS"));
        validateSetupLink(user);
        user.setPassword(encoder.encode(request.password()));
        user.setPin(encoder.encode(request.pin()));
        user.setRequiresPin(true);
        user.setFailedPinAttempts(0);
        user.setSetupToken(null);
        user.setSetupTokenExpiresAt(null);

        return getTokenResponse(user);
    }

    private void validateSetupLink(User user) {
        StaffAccount staffAccount = user.getStaffAccount();
        if (user.isPendingApproval() || !staffAccount.isEnabled() || staffAccount.getRole() == null) {
            throw new ApiException(HttpStatus.UNAUTHORIZED, "INACTIVE_ACCOUNT");
        }
        if (user.isOnboarded()) {
            throw new ApiException(HttpStatus.UNAUTHORIZED, "UNAUTHORIZED");
        }
        Instant expiresAt = user.getSetupTokenExpiresAt();
        if (expiresAt == null || !expiresAt.isAfter(Instant.now())) {
            throw new ApiException(HttpStatus.NOT_FOUND, "INVALID_TOKEN");
        }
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
                        localUploadService.buildPublicUrl("avatars", user.getUserProfile().getAvatarPath()),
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
