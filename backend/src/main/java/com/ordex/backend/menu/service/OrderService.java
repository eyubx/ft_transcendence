package com.ordex.backend.menu.service;

import org.springframework.stereotype.Service;

import com.ordex.backend.common.repository.OrderRepository;
import com.ordex.backend.menu.api.dto.OrderRequest;

@Service 
public class OrderService {
    private final OrderRepository orderRepository;
    
    public OrderService(OrderRepository orderRepository) {
        this.orderRepository = orderRepository;
    }
    public  void createOrder(OrderRequest order) {
        System.out.println(order);
        // order.items();
    }
}
