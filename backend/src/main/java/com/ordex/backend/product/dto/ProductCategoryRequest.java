package com.ordex.backend.product.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public record ProductCategoryRequest(@NotBlank @Size(max = 100) String title) {
    public ProductCategoryRequest {
        title = title == null ? null : title.trim();
    }
}
