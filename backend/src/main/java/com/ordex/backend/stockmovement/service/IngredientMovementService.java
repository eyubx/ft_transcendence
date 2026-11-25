package com.ordex.backend.stockmovement.service;

import java.math.BigDecimal;

import com.ordex.backend.common.enums.MovementType;
import com.ordex.backend.stockmovement.api.dto.IngredientMovementResponse;
import com.ordex.backend.stockmovement.api.dto.MovementStatsResponse;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

public interface IngredientMovementService {

    Page<IngredientMovementResponse> getMovements(Pageable pageable, String search, MovementType movementType);

    MovementStatsResponse getMovementStats();

    IngredientMovementResponse recordMovement(
            Long ingredientId,
            MovementType movementType,
            BigDecimal quantity,
            Long actorId);
}
