package com.ordex.backend.account.dto.auth;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public record SignupRequest(
        @NotBlank @Size(max = 255) String username,
        @NotBlank @Email @Size(max = 255) String email,
        @NotBlank @Size(max = 255) String firstname,
        @NotBlank @Size(max = 255) String lastname) {

    public SignupRequest {
        username = strip(username);
        email = strip(email);
        firstname = strip(firstname);
        lastname = strip(lastname);
    }

    private static String strip(String value) {
        return value == null ? null : value.strip();
    }
}
