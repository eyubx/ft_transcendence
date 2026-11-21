package com.ordex.backend.kitchen.api.dto;

import com.ordex.backend.common.enums.OrderStatus;
import com.ordex.backend.common.enums.OrderType;

import java.util.List;

public record OrderDto(
    Long id,
    OrderType orderType,
    OrderStatus status,
    List<ItemDto> items
) {}