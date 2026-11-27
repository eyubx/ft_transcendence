package com.ordex.backend.kitchen.api.dto;

import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Positive;

public record BurnedItemDto(
    @NotNull(message = "need item id")
    @Positive(message = "item id need to be positive")
    Long itemId
) {

}
