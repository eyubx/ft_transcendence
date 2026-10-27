package com.ordex.backend.common.sse.event;

import com.ordex.backend.common.enums.UserRole;

import java.util.List;

public record SseEvent(
        Long userId,
        List<UserRole> roles,
        String eventName,
        Object payload
) {
    public SseEvent {
        roles = List.copyOf(roles);
    }
}
