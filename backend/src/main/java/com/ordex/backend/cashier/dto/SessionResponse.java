package com.ordex.backend.cashier.dto;

import java.time.LocalDateTime;

public record SessionResponse(
        Long sessionId,
        Long tableId,
        Long waiterId,
        LocalDateTime startedAt,
        LocalDateTime endedAt
) {

}
