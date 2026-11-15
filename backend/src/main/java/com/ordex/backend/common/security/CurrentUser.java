package com.ordex.backend.common.security;

import java.util.Optional;

import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Component;

/**
 * Small accessor for the authenticated caller.
 *
 * <p>{@link JwtAuthenticationFilter} puts the user id in the authentication
 * principal, so services can attribute writes (stock movements) to a real
 * account instead of writing anonymous rows.</p>
 */
@Component
public class CurrentUser {

    public Optional<Long> id() {
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();

        if (authentication == null || !authentication.isAuthenticated()) {
            return Optional.empty();
        }

        if (authentication.getPrincipal() instanceof Long userId) {
            return Optional.of(userId);
        }

        return Optional.empty();
    }
}
