package com.ordex.backend.account.dto.auth;

import com.ordex.backend.common.enums.UserRole;

public record AuthenticatedResponse(
    Long id,
    String username,
    String email,
    UserRole role
) {

}
