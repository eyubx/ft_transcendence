package com.ordex.backend.menu.api.dto;

import java.util.*;

import com.ordex.backend.common.enums.OrderType;

import jakarta.validation.constraints.NotNull;

public record OrderRequest(
    @NotNull  Long table,
    @NotNull OrderType type,
    @NotNull Long sessionId,
    List<OrderItemRequest> items
) {
}
