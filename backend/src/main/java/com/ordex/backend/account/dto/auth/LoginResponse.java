package com.ordex.backend.account.dto.auth;

import com.ordex.backend.common.enums.UserRole;

public record LoginResponse(
    Long id,
    String firstName,
    String lastName,
    String username,
    String email,
    String avatarPath,
    UserRole role,
    String accessToken,
    boolean requiresPin, 
    boolean isPinLocked
) {
}
