package com.ordex.backend.ai.config;

import java.time.Duration;
import java.util.concurrent.Executor;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.http.client.SimpleClientHttpRequestFactory;
import org.springframework.scheduling.annotation.EnableScheduling;
import org.springframework.scheduling.concurrent.ThreadPoolTaskExecutor;
import org.springframework.web.client.RestClient;

@Configuration
@EnableScheduling
public class AiConfig {

    @Bean
    RestClient ragClient(RestClient.Builder builder,
            @Value("${app.rag.base-url}") String baseUrl,
            @Value("${app.rag.shared-secret}") String secret) {
        return client(builder, baseUrl, secret, Duration.ofSeconds(35));
    }

    @Bean
    RestClient ragCatalogClient(RestClient.Builder builder,
            @Value("${app.rag.base-url}") String baseUrl,
            @Value("${app.rag.shared-secret}") String secret) {
        return client(builder, baseUrl, secret, Duration.ofSeconds(90));
    }

    private RestClient client(RestClient.Builder builder, String baseUrl, String secret, Duration readTimeout) {
        var factory = new SimpleClientHttpRequestFactory();
        factory.setConnectTimeout(Duration.ofSeconds(2));
        factory.setReadTimeout(readTimeout);
        return builder.clone().baseUrl(baseUrl).requestFactory(factory)
                .defaultHeader("X-Rag-Secret", secret).build();
    }

    @Bean(defaultCandidate = false)
    Executor chatExecutor() {
        var executor = new ThreadPoolTaskExecutor();
        executor.setCorePoolSize(8);
        executor.setMaxPoolSize(8);
        executor.setQueueCapacity(0);
        executor.setVirtualThreads(true);
        executor.setThreadNamePrefix("chat-");
        return executor;
    }
}
