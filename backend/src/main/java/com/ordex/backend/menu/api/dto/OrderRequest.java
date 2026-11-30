package com.ordex.backend.menu.api.dto;

import java.util.List;

import com.ordex.backend.common.enums.OrderType;

import jakarta.validation.Valid;
import jakarta.validation.constraints.NotNull;

public record OrderRequest(
    @NotNull Long table,
    @NotNull OrderType type,
    @NotNull Long sessionId,
    @NotNull List<@Valid OrderItemRequest> items
) {}
