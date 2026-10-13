package com.ordex.backend.menu.api.dto;
import  java.util.*;

public record OrderItemRequest(Long Note, List<OrderItemSupplementRequest> supplements, Long id) {}
