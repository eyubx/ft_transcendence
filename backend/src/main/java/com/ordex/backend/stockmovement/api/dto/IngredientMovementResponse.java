package com.ordex.backend.stockmovement.api.dto;

import java.math.BigDecimal;
import java.time.LocalDateTime;

import com.ordex.backend.common.enums.MovementType;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;

@Getter
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class IngredientMovementResponse {

    private Long id;

    private Long ingredientId;

    private String ingredientName;

    private MovementType movementType;

    private BigDecimal quantityChange;

    private BigDecimal price;

    private String reason;

    private Long orderId;

    private Long createdById;

    private String createdByUsername;

    private LocalDateTime createdAt;
}
