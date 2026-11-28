package com.ordex.backend.product.dto;

import java.math.BigDecimal;

import jakarta.validation.constraints.DecimalMin;
import jakarta.validation.constraints.Digits;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;

public record SupplementRequest(
        @NotBlank @Size(max = 100) String title,
        @Size(max = 50) String type,
        @NotNull @DecimalMin("0") @Digits(integer = 10, fraction = 2) BigDecimal price) {

    public SupplementRequest {
        title = title == null ? null : title.trim();
        type = type == null || type.isBlank() ? null : type.trim();
    }
}
