package com.ordex.backend.stockmovement.service;

import java.math.BigDecimal;
import java.util.List;

import com.ordex.backend.common.entity.Ingredient;
import com.ordex.backend.common.entity.Order;
import com.ordex.backend.common.enums.MovementType;
import com.ordex.backend.stockmovement.api.dto.IngredientMovementResponse;
import com.ordex.backend.stockmovement.api.dto.MovementStatsResponse;
import com.ordex.backend.stockmovement.api.dto.RecordMovementRequest;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

public interface IngredientMovementService {

    Page<IngredientMovementResponse> getMovements(
            Pageable pageable,
            String search,
            MovementType movementType);

    MovementStatsResponse getMovementStats();

    List<IngredientMovementResponse> getMovementsByIngredient(Long ingredientId);

    /**
     * Applies a stock change and records it. Used internally by the ingredient
     * service (initial purchase, quantity adjustment).
     */
    void createMovement(
            Ingredient ingredient,
            MovementType movementType,
            BigDecimal quantityChange,
            BigDecimal price,
            String reason,
            Order order,
            Long actorId);

    /**
     * Public entry point: record a usage, waste or manual adjustment for an
     * existing ingredient.
     */
    IngredientMovementResponse recordMovement(Long ingredientId, RecordMovementRequest request, Long actorId);
}
