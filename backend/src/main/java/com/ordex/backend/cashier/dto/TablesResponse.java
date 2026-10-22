package com.ordex.backend.cashier.dto;

import java.util.List;


public record TablesResponse(
    List<TableInfo> tables,
    int availableCount,
    int occupiedCount,
    int needsAttentionCount
    ){}
