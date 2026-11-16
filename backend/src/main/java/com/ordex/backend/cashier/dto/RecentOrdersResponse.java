package com.ordex.backend.cashier.dto;

import com.fasterxml.jackson.annotation.JsonFormat;
import com.ordex.backend.common.enums.OrderType;

import java.math.BigDecimal;
import java.time.LocalDateTime;

public record RecentOrdersResponse(
        Long orderId,
        OrderType  type,
        @JsonFormat(pattern = "uuuu-MM-dd'T'HH:mm") LocalDateTime time,
        BigDecimal amount
) {
}
