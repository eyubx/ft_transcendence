package com.ordex.backend.kitchen.api.dto;

import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Positive;

public record UpdateOrderStatusDto(
    @NotNull(message = "need order id")
    @Positive(message = "order id need to be positive")
    Long orderId
) {

}
