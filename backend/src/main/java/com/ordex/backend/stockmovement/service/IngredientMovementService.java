package com.ordex.backend.stockmovement.service;

import com.ordex.backend.common.entity.Ingredient;
import com.ordex.backend.common.entity.Order;
import com.ordex.backend.common.enums.MovementType;
import com.ordex.backend.stockmovement.api.dto.IngredientMovementResponse;
import com.ordex.backend.stockmovement.api.dto.MovementStatsResponse;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

import java.util.List;

public interface IngredientMovementService {

    Page<IngredientMovementResponse> getMovements(
            Pageable pageable,
            String search,
            MovementType movementType
    );

    List<IngredientMovementResponse> getMovementsByIngredient(
            Long ingredientId
    );

    MovementStatsResponse getMovementStats();

    void createMovement(
            Ingredient ingredient,
            MovementType movementType,
            Double quantityChange,
            Double price,
            String reason,
            Order order
    );
}
