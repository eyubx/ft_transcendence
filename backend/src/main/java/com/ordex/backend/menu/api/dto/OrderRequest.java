package com.ordex.backend.menu.api.dto;

import  java.util.*;
public record OrderRequest(Long table,String type,  List<OrderItemRequest> items) {}
