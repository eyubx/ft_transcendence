package com.ordex.backend.menu.api.dto;
import  java.util.*;

import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;

public record OrderItemRequest(
    @NotNull Long id,
    @NotNull Long quantity,
    @NotNull @Size(max = 255) String note,
    @NotNull List<OrderItemSupplementRequest> supplements
) {}
