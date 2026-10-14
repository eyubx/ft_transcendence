    package com.ordex.backend.menu.service;

import com.ordex.backend.common.repository.SupplementRepository;
import org.springframework.stereotype.Service;

import com.ordex.backend.common.repository.OrderRepository;
import com.ordex.backend.common.repository.ProductRepository;
import com.ordex.backend.common.repository.SupplementProductRepository;
import com.ordex.backend.common.entity.*;
import com.ordex.backend.common.enums.OrderType;
import com.ordex.backend.menu.api.dto.*;

import jakarta.transaction.Transactional;
import lombok.RequiredArgsConstructor;
import java.util.*;

@Service
@RequiredArgsConstructor
public class OrderService {
    private final SupplementRepository supplementRepository;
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
            orderItem.setProduct(product);
            orderItem.setNote(item.Note());
            orderItem.setOrder(orderEntity);

            List<OrderItemSupplement> supplemetsItem = new ArrayList<>();

            for (OrderItemSupplementRequest Supp : item.supplements()) {
                OrderItemSupplement orderItemSupplement = new OrderItemSupplement();
                SupplementProduct SP = new SupplementProduct();
                Supplement splmt = supplementRepository.findById(Supp.id()).orElseThrow(() -> new IllegalArgumentException("no supp"));
                SP.setProduct(product);
                SP.setSupplement(splmt);
                orderItemSupplement.setSupplementProduct(SP);
                orderItemSupplement.setOrderItem(orderItem);

                supplemetsItem.add(orderItemSupplement);
            }
            orderItem.setSupplements(supplemetsItem);
            newOrderItem.add(orderItem);
        }
        orderEntity.setItems(newOrderItem);
        orderEntity.setType(OrderType.DINE_IN);
        orderRepository.save(orderEntity);
    }
}
