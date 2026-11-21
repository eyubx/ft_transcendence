package com.ordex.backend.common.sse.dto;

import com.ordex.backend.common.enums.OrderStatus;
import com.ordex.backend.common.enums.OrderType;

public record OrderStatusAndId(
        long orderId,
        String message,
        OrderStatus status,
        OrderType type,
        String tableName
        
) {
}
