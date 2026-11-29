package com.ordex.backend.ai.dto;

import com.fasterxml.jackson.annotation.JsonProperty;
import java.util.List;

public record RagQueryRequest(
        String query,
        @JsonProperty("user_id") long waiterStaffAccountId,
        @JsonProperty("session_id") long sessionId,
        @JsonProperty("available_product_ids") List<Long> availableProductIds) {}
