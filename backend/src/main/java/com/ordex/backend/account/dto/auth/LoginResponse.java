package com.ordex.backend.account.dto.auth;

import com.ordex.backend.common.enums.UserRole;

public record LoginResponse(
    Long id, 
    String username,
    String email,
    String avatarPath,
    UserRole role,
    String accessToken,
    boolean requiresPin, 
    boolean isPinLocked
) {
    public LoginResponse {
        if (avatarPath == null)
            avatarPath = "https://ui-avatars.com/api/?name="+username;
    }
}
