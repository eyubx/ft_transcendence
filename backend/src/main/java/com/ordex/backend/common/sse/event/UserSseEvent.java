package com.ordex.backend.common.sse.event;

import com.ordex.backend.common.enums.EventType;

public record UserSseEvent(Long recipientId, EventType eventName, Object payload) {
}
