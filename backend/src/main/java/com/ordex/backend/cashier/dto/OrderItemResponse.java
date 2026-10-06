package com.ordex.backend.cashier.dto;

import java.math.BigDecimal;
import java.util.List;

public record OrderItemResponse(
        long orderItemId,
        long productId,
        String title,
        String description,
        BigDecimal price,
        List<SupplementResponse> supplements
) {
}
