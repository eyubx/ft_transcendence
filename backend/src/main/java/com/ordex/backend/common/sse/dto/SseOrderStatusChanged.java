package com.ordex.backend.common.sse.dto;
import java.util.List;

public record SseOrderStatusChanged(
        long sessionId,
        List<OrderStatusAndId> orderStatusAndIds
) {
}
