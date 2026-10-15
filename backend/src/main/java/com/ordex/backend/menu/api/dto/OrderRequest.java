package com.ordex.backend.menu.api.dto;

import  java.util.*;
public record OrderRequest(Integer id, String tableName, List<OrderItemRequest> items) {

}
