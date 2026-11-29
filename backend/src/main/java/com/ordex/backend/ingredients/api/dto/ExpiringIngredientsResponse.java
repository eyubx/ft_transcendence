package com.ordex.backend.ingredients.api.dto;

import java.util.List;

import lombok.Builder;
import lombok.Getter;

@Getter
@Builder
public class ExpiringIngredientsResponse {

    private List<ExpiringIngredientResponse> items;
    private long total;
}
