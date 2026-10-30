package com.ordex.backend.account.dto.auth;

import com.ordex.backend.common.enums.UserRole;

public record LoginResponse(
    Long id, 
    String username,
    String email,
    UserRole role,
    String accessToken,
    boolean isLocked
) {

}
