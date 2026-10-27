package com.ordex.backend.account.dto.auth;

import jakarta.validation.constraints.Pattern;

public record UnlockRequest(
    @Pattern (regexp = "\\d{4}") String pin
) {

}
