package com.ordex.backend.account.service;

import java.time.Instant;

import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.ordex.backend.common.entity.RefreshToken;
import com.ordex.backend.common.entity.User;
import com.ordex.backend.common.exception.ApiException;
import com.ordex.backend.common.repository.RefreshTokenRepository;
import com.ordex.backend.common.repository.UserRepository;
import com.ordex.backend.common.security.JwtProperties;

@Service
public class RefreshTokenService {

    private final SecureTokenService secureTokenService;
    private final RefreshTokenRepository refreshTokenRepo;
    private final JwtProperties jwtPros;


    public RefreshTokenService(SecureTokenService secureTokenService, RefreshTokenRepository refreshTokenRepository, JwtProperties jwtPros) {
        this.secureTokenService = secureTokenService;
        this.refreshTokenRepo = refreshTokenRepository;
        this.jwtPros = jwtPros;
    }

    public String create (User user) {
        String rawToken = secureTokenService.generate();

        RefreshToken rt = new RefreshToken(
            user, secureTokenService.hash(rawToken),
            Instant.now().plus(jwtPros.refreshTokenTtl())
        );

        refreshTokenRepo.save(rt);

        return rawToken;
    }


    public User validateAndGetUser(String rawToken, Long expectedUserId) {
        if (rawToken == null || rawToken.isBlank()) {
            throw new ApiException(HttpStatus.UNAUTHORIZED, "NO_REFRESH_TOKEN");
        }
        String tokenHash = secureTokenService.hash(rawToken);
        RefreshToken token = refreshTokenRepo.findByToken(tokenHash)
                    .orElseThrow(() -> new ApiException(HttpStatus.UNAUTHORIZED, "NON_EXISTANT_REFRESH_TOKEN"));
        if (token.getRevokedAt() != null || !token.getExpiresAt().isAfter(Instant.now())) {
            throw new ApiException(HttpStatus.UNAUTHORIZED, "EXPIRED_OR_USED_REFRESH_TOKEN");
        }
        User user = token.getUser();
        if (!user.getId().equals(expectedUserId))
            throw new ApiException(HttpStatus.UNAUTHORIZED, "TOKEN_USER_MISMATCH");

        var staffAccount = user.getStaffAccount();
        if (user.isPendingApproval() || staffAccount == null || !staffAccount.isEnabled() || staffAccount.getRole() == null) {
            throw new ApiException(HttpStatus.UNAUTHORIZED, "ACCOUNT_INACTIVE");
        }

        token.setLastAccessedAt(Instant.now());

        return user;
    }

    public void invalidateToken(String rawToken) {
        if (rawToken == null || rawToken.isBlank()) {
            return;
        }

        String token = secureTokenService.hash(rawToken);
        refreshTokenRepo.findByToken(token).ifPresent(t -> {
            if (t.getRevokedAt() == null)
                t.setRevokedAt(Instant.now());
        });

    }

}
