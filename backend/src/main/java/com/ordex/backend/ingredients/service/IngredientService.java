package com.ordex.backend.ingredients.service;

import com.ordex.backend.common.enums.StockStatus;
import com.ordex.backend.ingredients.api.dto.CreateIngredientRequest;
import com.ordex.backend.ingredients.api.dto.ExpiringIngredientsResponse;
import com.ordex.backend.ingredients.api.dto.IngredientResponse;
import com.ordex.backend.ingredients.api.dto.InventoryStatsResponse;
import com.ordex.backend.ingredients.api.dto.UpdateIngredientRequest;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

public interface IngredientService {

    Page<IngredientResponse> getIngredients(Pageable pageable, String search, StockStatus status);

    InventoryStatsResponse getInventoryStats();

    ExpiringIngredientsResponse getExpiringIngredients(int withinDays, int limit);

    IngredientResponse createIngredient(CreateIngredientRequest request, Long actorId);

    IngredientResponse updateIngredient(Long id, UpdateIngredientRequest request, Long actorId);

    void deleteIngredient(Long id);
}
