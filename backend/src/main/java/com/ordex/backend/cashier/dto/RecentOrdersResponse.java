package com.ordex.backend.cashier.dto;

import com.ordex.backend.common.enums.OrderType;

import java.math.BigDecimal;
import java.time.LocalDateTime;

public record RecentOrdersResponse(
        Long orderId,
        OrderType  type,
        LocalDateTime time,
        BigDecimal amount
) {
}
