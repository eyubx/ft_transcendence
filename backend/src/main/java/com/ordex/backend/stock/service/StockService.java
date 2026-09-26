package com.ordex.backend.stock.service;

import com.ordex.backend.common.entity.Ingredient;
import com.ordex.backend.stock.api.dto.CreateIngredientRequest;
import com.ordex.backend.stock.api.dto.IngredientResponse;
import com.ordex.backend.stock.api.dto.UpdateIngredientRequest;

import java.util.List;

public interface StockService {

    List<IngredientResponse> getIngredients();

    IngredientResponse getIngredient(Long id);

    IngredientResponse createIngredient(
            CreateIngredientRequest request
    );

    IngredientResponse updateIngredient(
            Long id,
            UpdateIngredientRequest request
    );

    void deleteIngredient(Long id);
}
