package com.ordex.backend.ai.service;

import com.ordex.backend.ai.dto.ChatHistoryResponse;
import com.ordex.backend.ai.dto.ChatRequest;
import com.ordex.backend.ai.dto.RagQueryRequest;
import com.ordex.backend.ai.service.ChatSessionService.OpenSession;
import com.ordex.backend.common.exception.ApiException;
import java.io.IOException;
import java.io.InputStream;
import java.io.InputStreamReader;
import java.net.SocketTimeoutException;
import java.nio.charset.StandardCharsets;
import java.time.Duration;
import java.util.ArrayDeque;
import java.util.HashMap;
import java.util.Map;
import java.util.UUID;
import java.util.concurrent.Executor;
import java.util.concurrent.RejectedExecutionException;
import java.util.concurrent.atomic.AtomicBoolean;
import java.util.concurrent.atomic.AtomicReference;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Qualifier;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.client.ClientHttpResponse;
import org.springframework.stereotype.Service;
import org.springframework.web.client.ResourceAccessException;
import org.springframework.web.client.RestClient;
import org.springframework.web.client.RestClientException;
import org.springframework.web.client.RestClientResponseException;
import org.springframework.web.servlet.mvc.method.annotation.SseEmitter;

@Slf4j
@Service
public class AiService {

    private static final long RATE_WINDOW_NANOS = Duration.ofMinutes(1).toNanos();
    private static final int MAX_REQUESTS_PER_WINDOW = 6;
    private static final Map<String, String> UNAVAILABLE =
            Map.of("message", "Could not get an answer. Please try again.");

    private final RestClient ragClient;
    private final Executor executor;
    private final MenuCatalogReader menuCatalogReader;
    private final Map<Long, SessionWindow> sessions = new HashMap<>();

    public AiService(@Qualifier("ragClient") RestClient ragClient,
            @Qualifier("chatExecutor") Executor executor, MenuCatalogReader menuCatalogReader) {
        this.ragClient = ragClient;
        this.executor = executor;
        this.menuCatalogReader = menuCatalogReader;
    }

    public SseEmitter streamAnswer(OpenSession session, ChatRequest request) {
        var admission = admit(session.sessionId());
        var stream = new ChatStream();
        stream.emitter.onCompletion(stream::stop);
        stream.emitter.onError(error -> stream.stop());
        stream.emitter.onTimeout(() -> {
            stream.stop();
            finishUnavailable(stream.emitter);
        });

        try {
            executor.execute(() -> {
                try {
                    stream.worker.set(Thread.currentThread());
                    if (!stream.stopped.get()) {
                        streamToBrowser(session, request, stream);
                    }
                } finally {
                    stream.worker.set(null);
                    release(admission);
                }
            });
        } catch (RejectedExecutionException ex) {
            reject(admission);
            throw new ApiException(HttpStatus.SERVICE_UNAVAILABLE, "CHAT_WORKERS_BUSY");
        }
        return stream.emitter;
    }

    public ChatHistoryResponse history(OpenSession session) {
        String requestId = UUID.randomUUID().toString();
        try {
            var history = ragClient.get().uri(builder -> builder.path("/history")
                            .queryParam("user_id", session.waiterStaffAccountId())
                            .queryParam("session_id", session.sessionId()).build())
                    .header("X-Request-Id", requestId).accept(MediaType.APPLICATION_JSON)
                    .retrieve().body(ChatHistoryResponse.class);
            if (history == null || history.messages() == null) {
                throw new ApiException(HttpStatus.BAD_GATEWAY, "CHAT_HISTORY_INVALID");
            }
            return history;
        } catch (RestClientResponseException ex) {
            log.warn("rag_history_failed request_id={} status={}", requestId, ex.getStatusCode().value());
            HttpStatus status = switch (ex.getStatusCode().value()) {
                case 503 -> HttpStatus.SERVICE_UNAVAILABLE;
                case 504 -> HttpStatus.GATEWAY_TIMEOUT;
                default -> HttpStatus.BAD_GATEWAY;
            };
            throw new ApiException(status, "CHAT_HISTORY_UNAVAILABLE");
        } catch (ResourceAccessException ex) {
            HttpStatus status = ex.getMostSpecificCause() instanceof SocketTimeoutException
                    ? HttpStatus.GATEWAY_TIMEOUT : HttpStatus.SERVICE_UNAVAILABLE;
            throw new ApiException(status, "CHAT_HISTORY_UNAVAILABLE");
        } catch (RestClientException ex) {
            throw new ApiException(HttpStatus.BAD_GATEWAY, "CHAT_HISTORY_UNAVAILABLE");
        }
    }

    private void streamToBrowser(OpenSession session, ChatRequest request, ChatStream stream) {
        String requestId = UUID.randomUUID().toString();
        long started = System.nanoTime();
        boolean completed = false;
        try {
            var payload = new RagQueryRequest(request.query(), session.waiterStaffAccountId(), session.sessionId(),
                    menuCatalogReader.availableProductIds());
            if (stream.stopped.get()) {
                return;
            }
            completed = Boolean.TRUE.equals(ragClient.post().uri("/query")
                    .contentType(MediaType.APPLICATION_JSON).accept(MediaType.TEXT_PLAIN)
                    .header("X-Request-Id", requestId).body(payload)
                    .exchange((outgoing, response) -> forward(response, stream, requestId)));
        } catch (RuntimeException ex) {
            if (!stream.stopped.get()) {
                log.warn("rag_query_failed request_id={} failure={}", requestId, ex.getClass().getSimpleName());
            }
        } finally {
            log.info("chat_stream_finished request_id={} completed={} duration_ms={}",
                    requestId, completed, Duration.ofNanos(System.nanoTime() - started).toMillis());
        }
        if (!stream.stopped.get()) {
            if (completed) {
                finish(stream.emitter, "done", Map.of());
            } else {
                finishUnavailable(stream.emitter);
            }
        }
    }

    private boolean forward(ClientHttpResponse response, ChatStream stream, String requestId) throws IOException {
        if (stream.stopped.get()) {
            return false;
        }
        var status = response.getStatusCode();
        var contentType = response.getHeaders().getContentType();
        if (!status.is2xxSuccessful() || contentType == null || !MediaType.TEXT_PLAIN.isCompatibleWith(contentType)) {
            log.warn("rag_query_rejected request_id={} status={}", requestId, status.value());
            return false;
        }

        try (var body = response.getBody()) {
            stream.upstream.set(body);
            var reader = new InputStreamReader(body, StandardCharsets.UTF_8);
            char[] buffer = new char[1024];
            int pending = 0;
            boolean sentText = false;
            while (!stream.stopped.get()) {
                int count = reader.read(buffer, pending, buffer.length - pending);
                if (count == -1) {
                    return sentText && pending == 0;
                }
                int length = pending + count;
                pending = length > 0 && Character.isHighSurrogate(buffer[length - 1]) ? 1 : 0;
                if (length > pending) {
                    try {
                        send(stream.emitter, "delta", Map.of("text", new String(buffer, 0, length - pending)));
                    } catch (IOException | IllegalStateException ex) {
                        stream.stop();
                        return false;
                    }
                    sentText = true;
                }
                if (pending == 1) {
                    buffer[0] = buffer[length - 1];
                }
            }
            return false;
        } finally {
            stream.upstream.set(null);
        }
    }

    private void finishUnavailable(SseEmitter emitter) {
        finish(emitter, "chatbot-unavailable", UNAVAILABLE);
    }

    private void finish(SseEmitter emitter, String event, Map<String, ?> data) {
        try {
            send(emitter, event, data);
            emitter.complete();
        } catch (IOException | IllegalStateException ex) {
            log.debug("Chat SSE closed before the terminal event");
        }
    }

    private void send(SseEmitter emitter, String event, Map<String, ?> data) throws IOException {
        emitter.send(SseEmitter.event().name(event).data(data, MediaType.APPLICATION_JSON));
    }

    private synchronized SessionWindow admit(long sessionId) {
        long now = System.nanoTime();
        sessions.values().removeIf(window -> {
            expire(window, now);
            return !window.active && window.starts.isEmpty();
        });
        var window = sessions.computeIfAbsent(sessionId, ignored -> new SessionWindow());
        // A session has a single verified waiter, so this also guards the waiter/session pair.
        if (window.active || window.starts.size() >= MAX_REQUESTS_PER_WINDOW) {
            throw new ApiException(HttpStatus.TOO_MANY_REQUESTS, "CHAT_RATE_LIMITED");
        }
        window.starts.addLast(now);
        window.active = true;
        return window;
    }

    private void expire(SessionWindow window, long now) {
        while (!window.starts.isEmpty() && now - window.starts.getFirst() >= RATE_WINDOW_NANOS) {
            window.starts.removeFirst();
        }
    }

    private synchronized void release(SessionWindow window) {
        window.active = false;
    }

    private synchronized void reject(SessionWindow window) {
        window.starts.removeLast();
        window.active = false;
    }

    private static class SessionWindow {
        private final ArrayDeque<Long> starts = new ArrayDeque<>();
        private boolean active;
    }

    private static class ChatStream {
        private final SseEmitter emitter = new SseEmitter(120_000L);
        private final AtomicBoolean stopped = new AtomicBoolean();
        private final AtomicReference<InputStream> upstream = new AtomicReference<>();
        private final AtomicReference<Thread> worker = new AtomicReference<>();

        private void stop() {
            if (!stopped.compareAndSet(false, true)) {
                return;
            }
            var thread = worker.get();
            if (thread != null && thread != Thread.currentThread()) {
                thread.interrupt();
            }
            // Closing the response wrapper would drain the body instead of cancelling it.
            var body = upstream.getAndSet(null);
            if (body != null) {
                try {
                    body.close();
                } catch (IOException ignored) {
                    // The peer may already have closed the socket.
                }
            }
        }
    }
}
