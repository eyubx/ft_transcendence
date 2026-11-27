package com.ordex.backend.menu.api.dto;


import com.ordex.backend.common.enums.OrderStatus;
import com.ordex.backend.common.enums.OrderType;

public record InnerOrderService(Long orderId, OrderStatus status,String message, OrderType type, String tableName) {}
