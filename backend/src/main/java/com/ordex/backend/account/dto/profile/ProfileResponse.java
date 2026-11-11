package com.ordex.backend.account.dto.profile;

import com.ordex.backend.common.enums.UserRole;

public record ProfileResponse(
    String username,
    UserRole role,
    String avatar,
    String firstName,
    String lastName
) {

}
