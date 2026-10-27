package com.ordex.backend.account.dto.auth;

import jakarta.validation.constraints.NotBlank;

public record LoginRequest(
    @NotBlank String username,
    @NotBlank String password,
    Boolean rememberMe
) {
    public LoginRequest {
        if (rememberMe == null) {
            rememberMe = false;
        }
    }
}
