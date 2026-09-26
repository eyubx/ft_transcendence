package com.ordex.backend.stock.api.dto;

import com.ordex.backend.common.enums.StockStatus;

import lombok.Builder;
import lombok.Data;

@Data
@Builder
public class IngredientResponse {

    private Long id;

    private String name;

    private String category;

    private Double quantity;

    private Double price;

    private Double minimumStock;

    private String unit;

    private StockStatus stockStatus;

    private String supplier;
}
