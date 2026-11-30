package com.ordex.backend.account.dto.profile;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public record UpdateProfileRequest(
        @NotBlank(message = "First name is required") @Size(max = 255) String firstName,
        @NotBlank(message = "Last name is required") @Size(max = 255) String lastName) {

    public UpdateProfileRequest {
        firstName = firstName == null ? null : firstName.strip();
        lastName = lastName == null ? null : lastName.strip();
    }
}
