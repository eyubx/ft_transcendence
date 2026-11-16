package com.ordex.backend.product.dto;

import java.math.BigDecimal;
import java.util.List;

import com.ordex.backend.common.entity.IngredientProduct;
import com.ordex.backend.common.entity.Product;

public record ProductResponse(Long id, String title, String description, BigDecimal price,
        String image, CategoryResponse category, List<RecipeIngredientResponse> ingredients) {

    public static ProductResponse from(Product product, List<IngredientProduct> recipe) {
        var category = product.getCategory();
        return new ProductResponse(product.getId(), product.getTitle(), product.getDescription(),
                product.getPrice(), product.getImage(), new CategoryResponse(category.getId(), category.getTitle()),
                recipe.stream().map(item -> new RecipeIngredientResponse(item.getIngredient().getId(),
                        item.getIngredient().getName(), item.getIngredient().getName(), item.getRequiredAmount())).toList());
    }

    public record CategoryResponse(Long id, String title) {}

    public record RecipeIngredientResponse(Long ingredientId, String name, String unit, Double requiredAmount) {}
}
