package com.ordex.backend.ai.service;

import com.ordex.backend.common.event.ProductCatalogChanged;
import java.nio.charset.StandardCharsets;
import java.time.Duration;
import java.util.concurrent.atomic.AtomicLong;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Qualifier;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.MediaType;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Service;
import org.springframework.transaction.event.TransactionalEventListener;
import org.springframework.web.client.RestClient;
import org.springframework.web.client.RestClientResponseException;

@Slf4j
@Service
public class MenuCatalogSyncService {

    static final String SEPARATOR = "\n---\n";
    private static final MediaType TEXT_UTF8 = new MediaType(
        MediaType.TEXT_PLAIN,
        StandardCharsets.UTF_8
    );

    private final MenuCatalogReader reader;
    private final RestClient client;
    private final boolean enabled;

    public MenuCatalogSyncService(
        MenuCatalogReader reader,
        @Qualifier("ragCatalogClient") RestClient client,
        @Value("${app.rag.shared-secret}") String secret
    ) {
        this.reader = reader;
        this.client = client;
        enabled = !secret.isBlank();
    }

    @Scheduled(fixedDelay = 5000)
    public void sync() {
        if (!enabled) {
            return;
        }
        try {
            var documents = reader.snapshot();
            client
                .put()
                .uri("/catalog/products")
                .contentType(TEXT_UTF8)
                .body(String.join(SEPARATOR, documents))
                .retrieve()
                .toBodilessEntity();
            log.info("rag_catalog_synced products={}", documents.size());
        } catch (RuntimeException ex) {
            log.warn("rag_catalog_sync_failed reason={}", ex.getMessage());
        }
    }
}
