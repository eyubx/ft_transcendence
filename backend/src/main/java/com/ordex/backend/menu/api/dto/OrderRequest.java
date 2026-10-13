package com.ordex.backend.menu.api.dto;
import  java.util.*;
public record OrderRequest(Long TableNumber, List<OrderItemRequest> items) {

}
