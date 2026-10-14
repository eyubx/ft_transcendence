package com.ordex.backend.cashier.dto;

import com.ordex.backend.common.enums.OrderStatus;
import com.ordex.backend.common.enums.OrderType;

import java.time.LocalDateTime;
import java.util.List;

public record LiveOrder(
        long orderId,
        OrderType orderType,
        OrderStatus status,
        LocalDateTime createAt,
        String tableName,
        List<OrderItemResponse> items
) {
}
