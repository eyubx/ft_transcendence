package com.ordex.backend.menu.api.dto;

import  java.util.*;
public record OrderRequest(String table, List<OrderItemRequest> items) {

}
