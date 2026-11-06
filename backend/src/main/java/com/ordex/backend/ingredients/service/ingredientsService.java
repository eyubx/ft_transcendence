
package com.ordex.backend.ingredients.service;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

import com.ordex.backend.common.enums.StockStatus;
import com.ordex.backend.ingredients.api.dto.CreateIngredientRequest;
import com.ordex.backend.ingredients.api.dto.IngredientResponse;
import com.ordex.backend.ingredients.api.dto.InventoryStatsResponse;
import com.ordex.backend.ingredients.api.dto.UpdateIngredientRequest;

public interface ingredientsService {

    Page<IngredientResponse> getIngredients(
            Pageable pageable,
            String search,
            StockStatus status
    );

    IngredientResponse getIngredient(Long id);

    IngredientResponse createIngredient(
            CreateIngredientRequest request
    );

    IngredientResponse updateIngredient(
            Long id,
            UpdateIngredientRequest request
    );

    void deleteIngredient(Long id);

    void restoreIngredient(Long id);

    InventoryStatsResponse getInventoryStats();
}
