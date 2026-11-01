package com.ordex.backend.cashier.dto;

import java.util.List;


public record RestaurantTableResponse(
    List<RestaurantTableInfo> tables,
    int availableCount,
    int occupiedCount,
    int needAttentionCount
    ){}
