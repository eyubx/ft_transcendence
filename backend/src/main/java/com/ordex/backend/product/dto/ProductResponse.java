package com.ordex.backend.product.dto;

import java.math.BigDecimal;
import java.util.List;

import com.ordex.backend.common.entity.IngredientProduct;
import com.ordex.backend.common.entity.Product;
import com.ordex.backend.common.entity.SupplementProduct;

public record ProductResponse(Long id, String title, String description, BigDecimal price,
        String image, CategoryResponse category, List<RecipeIngredientResponse> ingredients,
        List<ProductSupplementResponse> supplements) {

    public static ProductResponse from(Product product, List<IngredientProduct> recipe, List<SupplementProduct> supplements) {
        var category = product.getCategory();
        return new ProductResponse(product.getId(), product.getTitle(), product.getDescription(),
                product.getPrice(), product.getImage(), new CategoryResponse(category.getId(), category.getTitle()),
                recipe.stream().map(item -> new RecipeIngredientResponse(item.getIngredient().getId(),
                        item.getIngredient().getName(), item.getIngredient().getUnit() == null ? "" : item.getIngredient().getUnit().name(), item.getRequiredAmount())).toList(),
                supplements.stream().filter(item -> Boolean.TRUE.equals(item.getStatus())).map(item -> {
                    var supplement = item.getSupplement();
                    return new ProductSupplementResponse(supplement.getId(), supplement.getTitle(), supplement.getType(),
                            supplement.getPrice() == null ? BigDecimal.ZERO : supplement.getPrice(), item.getPrice());
                }).toList());
    }

    public record CategoryResponse(Long id, String title) {}

    public record SupplementResponse(Long id, String title, String type, BigDecimal price) {}

    public record RecipeIngredientResponse(Long ingredientId, String name, String unit, BigDecimal requiredAmount) {}

    public record ProductSupplementResponse(Long supplementId, String title, String type, BigDecimal basePrice, BigDecimal price) {}
}
