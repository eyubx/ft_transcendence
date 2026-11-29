package com.ordex.backend.menu.api.dto;

import jakarta.validation.constraints.NotNull;

public record OrderItemSupplementRequest(@NotNull  Long id) {

}
