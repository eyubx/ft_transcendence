package com.ordex.backend.account.dto.profile;

import com.ordex.backend.common.enums.UserRole;

public record ProfileResponse(
    Long id,
    String username,
    String email,
    UserRole role,
    String avatar,
    String firstName,
    String lastName,
    boolean isOnline
) {
}
