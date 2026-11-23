package com.ordex.backend.ai.service;

import com.ordex.backend.ai.dto.ChatRequest;
import java.io.IOException;
import java.io.InputStreamReader;
import java.io.UncheckedIOException;
import java.nio.charset.StandardCharsets;
import java.util.Map;
import java.util.concurrent.Executor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Qualifier;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.MediaType;
import org.springframework.stereotype.Service;
import org.springframework.web.client.ResourceAccessException;
import org.springframework.web.client.RestClient;
import org.springframework.web.client.RestClientException;
import org.springframework.web.servlet.mvc.method.annotation.SseEmitter;

@Slf4j
@Service
public class AiService {

    private final RestClient ragClient;
    private final Executor executor;

    public AiService(
        RestClient.Builder builder,
        @Qualifier("applicationTaskExecutor") Executor executor,
        @Value("${RAG_BASE_URL:http://rag:9090}") String ragBaseUrl
    ) {
        this.ragClient = builder.baseUrl(ragBaseUrl).build();
        this.executor = executor;
    }

    public SseEmitter streamAnswer(ChatRequest request) {
        SseEmitter emitter = new SseEmitter(120_000L);
        executor.execute(() -> streamToBrowser(request, emitter));
        return emitter;
    }

    private void streamToBrowser(ChatRequest request, SseEmitter emitter) {
        try {
            boolean completed;
            try {
                completed = ragClient
                    .post()
                    .uri("/query")
                    .contentType(MediaType.APPLICATION_JSON)
                    .accept(MediaType.TEXT_PLAIN)
                    .body(request)
                    .exchange((req, res) -> {
                        if (!res.getStatusCode().is2xxSuccessful()) {
                            return false;
                        }

                        try (
                            var reader = new InputStreamReader(
                                res.getBody(),
                                StandardCharsets.UTF_8
                            )
                        ) {
                            char[] buffer = new char[1024];
                            int count;
                            while ((count = reader.read(buffer)) != -1) {
                                send(
                                    emitter,
                                    "delta",
                                    Map.of("text", new String(buffer, 0, count))
                                );
                            }
                        }
                        return true;
                    });
            } catch (RestClientException e) {
                log.warn("RAG request failed", e);
                completed = false;
            }

            if (completed) {
                send(emitter, "done", Map.of());
            } else {
                send(
                    emitter,
                    "chatbot-unavailable",
                    Map.of(
                        "message",
                        "Could not get an answer. Please try again."
                    )
                );
            }
            emitter.complete();
        } catch (UncheckedIOException e) {
            log.debug("Chat SSE write failed", e);
        }
    }

    private void send(SseEmitter emitter, String event, Map<String, ?> data) {
        try {
            emitter.send(
                SseEmitter.event()
                    .name(event)
                    .data(data, MediaType.APPLICATION_JSON)
            );
        } catch (IOException e) {
            throw new UncheckedIOException(e);
        }
    }
}
