package com.ordex.backend.menu.api.dto;
import  java.util.*;

import jakarta.validation.constraints.NotNull;

public record OrderItemRequest(
    @NotNull Long id,
    @NotNull Long quantity,
    @NotNull String note,
    @NotNull List<OrderItemSupplementRequest> supplements
) {}