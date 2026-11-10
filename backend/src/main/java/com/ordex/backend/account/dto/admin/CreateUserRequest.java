package com.ordex.backend.account.dto.admin;


import com.ordex.backend.common.enums.UserRole;

import jakarta.validation.constraints.NotBlank;

public record CreateUserRequest(
    @NotBlank String firstname,
    @NotBlank String lastname,
    @NotBlank String email,
    @NotBlank String username,
    UserRole role
) {

}
