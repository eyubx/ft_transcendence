package com.ordex.backend.ai.api;

import com.ordex.backend.ai.dto.ChatHistoryResponse;
import com.ordex.backend.ai.dto.ChatRequest;
import com.ordex.backend.ai.service.AiService;
import com.ordex.backend.ai.service.ChatSessionService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.CacheControl;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestHeader;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.servlet.mvc.method.annotation.SseEmitter;

@RequiredArgsConstructor
@RestController
@PreAuthorize("hasAnyAuthority('MANAGER','WAITER')")
@RequestMapping("/api/ai/chat")
public class AiController {

    private final AiService aiService;
    private final ChatSessionService chatSessionService;

    @PostMapping(produces = MediaType.TEXT_EVENT_STREAM_VALUE)
    public SseEmitter ask(@AuthenticationPrincipal Long userId,
            @RequestHeader("X-Table-Session-Id") long sessionSelector,
            @Valid @RequestBody ChatRequest request) {
        var session = chatSessionService.requireOpenSession(userId, sessionSelector);
        return aiService.streamAnswer(session, request);
    }

    @GetMapping(value = "/history", produces = MediaType.APPLICATION_JSON_VALUE)
    public ResponseEntity<ChatHistoryResponse> history(@AuthenticationPrincipal Long userId,
            @RequestHeader("X-Table-Session-Id") long sessionSelector) {
        var session = chatSessionService.requireOpenSession(userId, sessionSelector);
        return ResponseEntity.ok().cacheControl(CacheControl.noStore())
                .body(aiService.history(session));
    }
}
