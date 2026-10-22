package com.ordex.backend.cashier.dto;

import com.ordex.backend.common.enums.OrderStatus;

import java.util.List;

public record OrdersInfoResponse(
        long orderId,
        OrderStatus status,
        List<OrderItemResponse> items
) {
}
