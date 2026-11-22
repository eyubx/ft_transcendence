package com.ordex.backend.menu.api.dto;

import java.util.*;

import com.ordex.backend.common.enums.OrderType;

public record OrderRequest(Long table, OrderType type,Long sessionId, List<OrderItemRequest> items) {
}
