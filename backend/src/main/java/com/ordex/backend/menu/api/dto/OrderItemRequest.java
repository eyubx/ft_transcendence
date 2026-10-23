package com.ordex.backend.menu.api.dto;
import  java.util.*;

public record OrderItemRequest(
    Long id,
    String note,
    List<OrderItemSupplementRequest> supplements
) {}