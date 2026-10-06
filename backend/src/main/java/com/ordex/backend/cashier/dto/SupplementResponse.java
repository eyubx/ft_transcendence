package com.ordex.backend.cashier.dto;

public record SupplementResponse(
        long supplementId,
        String title,
        float price
) {
}
