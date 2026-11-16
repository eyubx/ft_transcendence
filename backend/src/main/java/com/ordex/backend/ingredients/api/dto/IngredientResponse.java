package com.ordex.backend.ingredients.api.dto;

import java.math.BigDecimal;
import java.time.LocalDate;

import com.ordex.backend.common.enums.IngredientUnit;
import com.ordex.backend.common.enums.StockStatus;

import lombok.Builder;
import lombok.Getter;

@Getter
@Builder
public class IngredientResponse {

    private Long id;

    private String name;

    private String category;

    private BigDecimal quantity;

    private BigDecimal price;

    private BigDecimal minimumStock;

    private IngredientUnit unit;

    private LocalDate expirationDate;

    private StockStatus stockStatus;

    private String supplier;
}
