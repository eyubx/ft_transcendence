package com.ordex.backend.common.sse.event;

import com.ordex.backend.common.enums.UserRole;
import com.ordex.backend.common.enums.EventType;
import java.util.List;

public record SseEvent(
        Long userId,
        List<UserRole> roles,
        EventType eventName,
        Object payload
) {
    public SseEvent {
        roles = List.copyOf(roles);
    }
}
