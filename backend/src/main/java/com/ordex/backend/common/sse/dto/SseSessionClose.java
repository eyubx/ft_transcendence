package com.ordex.backend.common.sse.dto;

import java.time.LocalDateTime;

public record SseSessionClose(
        long sessionId,
        LocalDateTime closedAt
) {
}
