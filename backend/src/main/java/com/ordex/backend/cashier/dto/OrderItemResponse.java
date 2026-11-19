package com.ordex.backend.cashier.dto;

import java.math.BigDecimal;
import java.util.List;

public record OrderItemResponse(
        long orderItemId,
        long productId,
        String title,
        BigDecimal price,
        long quantity,
        String orderNote,
        List<SupplementResponse> supplements,
        BigDecimal supplementationPrice
) {
}
