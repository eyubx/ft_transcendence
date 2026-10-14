package com.ordex.backend.menu.service;

import com.ordex.backend.common.repository.OrderItemRepository;

import org.springframework.stereotype.Service;

import com.ordex.backend.common.repository.OrderRepository;
import com.ordex.backend.common.repository.ProductRepository;
import com.ordex.backend.common.entity.*;
import com.ordex.backend.menu.api.dto.*;
import  java.util.*;

@Service 
public class OrderService {
    private final OrderRepository orderRepository;
    private final ProductRepository productRepository; 
    
    public OrderService(OrderRepository orderRepository, ProductRepository productRepository) {
        this.orderRepository = orderRepository;
        this.productRepository = productRepository;
    }
    public  void createOrder(OrderRequest order) {
        System.out.println(order.items());
        Order orderEntity = new Order();
        OrderItem orderItem = new OrderItem();
        List<OrderItem> newOrderItem = new ArrayList<>();
        
        for (OrderItemRequest item : order.items()) {
            Product product = productRepository.findById(item.id());
            orderItem.setProduct();
            productRepository.findById(item.id());
            newOrderItem.add(productRepository.findById(item.id()))
        }

        orderEntity.setItems(null);
        // order.items();
    }
}
