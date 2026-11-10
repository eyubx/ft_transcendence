package com.ordex.backend.account.dto.auth;

import jakarta.validation.constraints.NotBlank;

public record VerifyOboardingRquest(
    @NotBlank String token
) {

}
