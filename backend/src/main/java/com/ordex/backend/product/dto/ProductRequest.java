package com.ordex.backend.product.dto;

import java.math.BigDecimal;
import java.util.List;

import jakarta.validation.Valid;
import jakarta.validation.constraints.DecimalMax;
import jakarta.validation.constraints.DecimalMin;
import jakarta.validation.constraints.Digits;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Positive;
import jakarta.validation.constraints.Size;

public record ProductRequest(
        @NotBlank @Size(max = 255) String title,
        @Size(max = 255) String description,
        @NotNull @DecimalMin("0") @Digits(integer = 10, fraction = 2) BigDecimal price,
        @NotNull @Positive Long categoryId,
        @Valid List<@NotNull RecipeIngredientRequest> ingredients,
        @Valid List<@NotNull ProductSupplementRequest> supplements) {

    public ProductRequest {
        title = title == null ? null : title.trim();
        description = description == null ? null : description.trim();
        ingredients = ingredients == null ? List.of() : ingredients;
    }

    public record RecipeIngredientRequest(
            @NotNull @Positive Long ingredientId,
            @NotNull @DecimalMin(value = "0", inclusive = false) @DecimalMax("99999999.99")
            @Digits(integer = 8, fraction = 2) BigDecimal requiredAmount) {}

    public record ProductSupplementRequest(
            @NotNull @Positive Long supplementId,
            @NotNull @DecimalMin("0") @Digits(integer = 10, fraction = 2) BigDecimal price) {}
}
