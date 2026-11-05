package com.ordex.backend.ingredients.api.dto;

import lombok.Builder;
import lombok.Getter;

@Getter
@Builder
public class InventoryStatsResponse {

    private long totalIngredients;

    private long lowStock;

    private long outOfStock;

    private long expired;
}