package com.ordex.backend.account.dto.admin;


import com.ordex.backend.common.enums.UserRole;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;

public record CreateUserRequest(
    @NotBlank @Size(max = 255) String firstname,
    @NotBlank @Size(max = 255) String lastname,
    @NotBlank @Email @Size(max = 255) String email,
    @NotBlank @Size(max = 255) String username,
    @NotNull UserRole role
) {

}
