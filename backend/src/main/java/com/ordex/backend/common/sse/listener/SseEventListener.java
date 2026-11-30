package com.ordex.backend.common.sse.listener;

import com.ordex.backend.common.sse.event.SseEvent;
import com.ordex.backend.common.sse.event.UserSseEvent;
import com.ordex.backend.common.sse.service.SseService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Component;
import org.springframework.transaction.event.TransactionPhase;
import org.springframework.transaction.event.TransactionalEventListener;

@Component
@RequiredArgsConstructor
public class SseEventListener {

    private final SseService sseService;

    @TransactionalEventListener(phase = TransactionPhase.AFTER_COMMIT)
    public void onUserEvent(UserSseEvent event) {
        sseService.sendToUser(event.recipientId(), event.eventName(), event.payload());
    }

    @TransactionalEventListener(phase = TransactionPhase.AFTER_COMMIT)
    public void onOrderChangeStatus(SseEvent event) {
        sseService.sendEvent(event.userId(),
                event.roles(),
                event.eventName(),
                event.payload());
    }
}
