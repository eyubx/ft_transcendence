package com.ordex.backend.ai.dto;

import com.fasterxml.jackson.annotation.JsonAlias;
import java.time.Instant;
import java.util.List;

public record ChatHistoryResponse(List<Message> messages) {
    public record Message(long id, String role, String content,
            @JsonAlias("created_at") Instant createdAt) {}
}
