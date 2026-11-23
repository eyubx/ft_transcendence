package com.ordex.backend.ai.dto;

import jakarta.validation.constraints.NotBlank;

public record ChatRequest(
    @NotBlank String query
) {

}
