package com.ordex.backend.ai.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public record ChatRequest(@NotBlank @Size(max = 1000) String query) {
    public ChatRequest {
        query = query == null ? null : query.strip();
    }
}
