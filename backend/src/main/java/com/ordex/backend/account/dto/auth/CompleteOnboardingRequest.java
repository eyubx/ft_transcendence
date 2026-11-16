package com.ordex.backend.account.dto.auth;

import com.ordex.backend.common.validation.PasswordPolicy;
import jakarta.validation.constraints.AssertTrue;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;

public record CompleteOnboardingRequest(
    @NotBlank String token,
    String firstName,
    String lastName,
    @NotBlank @Size(min = 8) @Pattern(regexp = PasswordPolicy.REGEX, message = PasswordPolicy.MESSAGE) String password,
    @NotBlank String confirmPassword,
    @Pattern(regexp = "\\d{4}") String pin
) {
    @AssertTrue(message = "Passwords do not match")
    public boolean isPasswordConfirmed() {
        return password == null || password.equals(confirmPassword);
    }
}
