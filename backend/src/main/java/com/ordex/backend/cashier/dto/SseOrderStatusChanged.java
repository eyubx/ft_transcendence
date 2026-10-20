package com.ordex.backend.cashier.dto;

import com.ordex.backend.common.enums.OrderStatus;

import java.util.List;

public record SseOrderStatusChanged(
        List<Long> orderId,
        long sessionId,
        OrderStatus status
) {
}
