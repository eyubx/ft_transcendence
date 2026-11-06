package com.ordex.backend.stockmovement.service;

import com.ordex.backend.common.entity.Ingredient;
import com.ordex.backend.common.entity.Order;
import com.ordex.backend.common.enums.MovementType;
import com.ordex.backend.stockmovement.api.dto.IngredientMovementResponse;

import java.util.List;

public interface IngredientMovementService {

    List<IngredientMovementResponse> getMovements();

    List<IngredientMovementResponse> getMovementsByIngredient(
            Long ingredientId
    );

    void createMovement(
            Ingredient ingredient,
            MovementType movementType,
            Double quantityChange,
            Double price,
            String reason,
            Order order
    );
}