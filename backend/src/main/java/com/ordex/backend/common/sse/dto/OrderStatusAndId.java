package com.ordex.backend.common.sse.dto;

import com.ordex.backend.common.enums.OrderStatus;

public record OrderStatusAndId(
        long orderId,
        OrderStatus status
) {
}
