package com.ordex.backend.cashier.dto;

import com.ordex.backend.common.entity.Session;
import java.time.LocalDateTime;

/** TEMP_SESSION_TEST_ONLY: lifecycle helper response; keep SessionBillResponse when removing this. */
public record SessionResponse(
        Long sessionId,
        Long tableId,
        Long waiterId,
        LocalDateTime startedAt,
        LocalDateTime endedAt
) {
    public static SessionResponse from(Session session) {
        return new SessionResponse(session.getId(), session.getTable().getId(),
                session.getWaiter() == null ? null : session.getWaiter().getId(),
                session.getStartedAt(), session.getEndedAt());
    }
}
