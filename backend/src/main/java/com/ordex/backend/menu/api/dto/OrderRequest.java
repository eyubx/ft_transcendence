package com.ordex.backend.menu.api.dto;

import java.util.*;

public record OrderRequest(Long table, String type,Long sessionId, List<OrderItemRequest> items) {
}
