package com.ordex.backend.menu.service;

import com.ordex.backend.common.repository.OrderItemRepository;

import com.ordex.backend.common.repository.OrderItemSupplementRepository;
import com.ordex.backend.common.repository.SupplementRepository;
import org.springframework.stereotype.Service;

import com.ordex.backend.common.repository.OrderRepository;
import com.ordex.backend.common.repository.ProductRepository;
import com.ordex.backend.common.repository.SupplementProductRepository;
import com.ordex.backend.common.entity.*;
import com.ordex.backend.menu.api.dto.*;

import jakarta.transaction.Transactional;
import lombok.RequiredArgsConstructor;

import java.lang.foreign.SymbolLookup;
import java.util.*;

@Service
@RequiredArgsConstructor
public class OrderService {
    private final OrderItemRepository orderItemRepository;
    private final SupplementRepository supplementRepository;
    private final OrderItemSupplementRepository orderItemSupplementRepository;
    private final OrderRepository orderRepository;
    private final ProductRepository productRepository;
    public final SupplementProductRepository supplementProductRepository;

    @Transactional 
    public void createOrder(OrderRequest order) {
        Order orderEntity = new Order();
        List<OrderItem> newOrderItem = new ArrayList<>();
        
        for (OrderItemRequest item : order.items()) {
            OrderItem orderItem = new OrderItem();


            Product product = productRepository.findById(item.id()).orElseThrow(() -> new IllegalArgumentException("item not found"));
            List<OrderItemSupplement> supplemetsItem = new ArrayList<>();
            
            orderItem.setProduct(product);
            orderItem.setNote(item.Note());
            orderItem.setOrder(orderEntity);

            for (OrderItemSupplementRequest Supp : item.supplements()) {
               Supplement splmt = supplementRepository.findById(Supp.id()).orElseThrow(() -> new IllegalArgumentException("no supp"));
                
               OrderItemSupplement supplement = new OrderItemSupplement();

                SupplementProduct SP = new = supplementProductRepository.findById(Supp.id()).orElseThrow(() -> new IllegalArgumentException("no supplements"));
                
               
               
                supplement.setSupplementProduct(splmt);
                supplement.setOrderItem(orderItem);
                supplemetsItem.add(supplement);
            }
            orderItem.setSupplements(supplemetsItem);
            newOrderItem.add(orderItem);
        }
        orderEntity.setItems(newOrderItem);
        orderRepository.save(orderEntity);
    }
}
