package com.ordex.backend.menu.api.dto;
import  java.util.*;

public record OrderItemRequest(
    Long id,
    String Note,
    List<OrderItemSupplementRequest> supplements
) {}