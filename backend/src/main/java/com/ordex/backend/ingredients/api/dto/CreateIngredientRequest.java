package com.ordex.backend.ingredients.api.dto;

import java.math.BigDecimal;
import java.time.LocalDate;

import com.ordex.backend.common.enums.IngredientUnit;

import jakarta.validation.constraints.DecimalMin;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Positive;
import jakarta.validation.constraints.Size;
import lombok.Data;

@Data
public class CreateIngredientRequest {

    @NotBlank(message = "Name is required")
    @Size(max = 120, message = "Name cannot exceed 120 characters")
    private String name;

    @NotNull(message = "Category is required")
    @Positive(message = "Category ID must be positive")
    private Long categoryId;

    @NotNull(message = "Supplier is required")
    @Positive(message = "Supplier ID must be positive")
    private Long supplierId;

    @NotNull(message = "Initial quantity is required")
    @Positive(message = "Initial quantity must be greater than zero")
    private BigDecimal quantity;

    @NotNull(message = "Minimum stock is required")
    @DecimalMin(value = "0", message = "Minimum stock cannot be negative")
    private BigDecimal minimumStock;

    @NotNull(message = "Price is required")
    @DecimalMin(value = "0", message = "Price cannot be negative")
    private BigDecimal price;

    @NotNull(message = "Unit is required")
    private IngredientUnit unit;

    @NotNull(message = "Expiration date is required")
    private LocalDate expirationDate;
}
