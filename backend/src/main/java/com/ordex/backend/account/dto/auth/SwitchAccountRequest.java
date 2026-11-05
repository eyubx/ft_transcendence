package com.ordex.backend.account.dto.auth;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Pattern;

public record SwitchAccountRequest(
    @NotNull Long userId,
    @Pattern(regexp = "\\d{4}") String pin
) {

}
