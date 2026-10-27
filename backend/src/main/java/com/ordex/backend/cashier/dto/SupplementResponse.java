package com.ordex.backend.cashier.dto;

import java.math.BigDecimal;

public record SupplementResponse(
        long supplementId,
        String title,
        BigDecimal price
) {
}
