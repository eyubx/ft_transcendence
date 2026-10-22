package com.ordex.backend.menu.service;

import org.springframework.stereotype.Service;

import com.ordex.backend.common.repository.ProductRepository;
import com.ordex.backend.common.repository.SupplementProductRepository;
import com.ordex.backend.common.entity.*;
import com.ordex.backend.common.enums.OrderType;
import com.ordex.backend.menu.api.dto.*;

import jakarta.transaction.Transactional;

import java.math.BigDecimal;
import java.util.*;

@Service
public class OrderService {
    private final ProductRepository productRepository;
    public final SupplementProductRepository supplementProductRepository;

    public OrderService(ProductRepository productRepository, SupplementProductRepository supplementProductRepository) {
        this.productRepository = productRepository;
        this.supplementProductRepository  = supplementProductRepository;
    }
    @Transactional
    public void createOrder(OrderRequest order) {
        Order orderEntity = new Order();
        List<OrderItem> newOrderItem = new ArrayList<>();
        for (OrderItemRequest item : order.items()) {
            BigDecimal totalPrice = BigDecimal.ZERO;
            OrderItem orderItem = new OrderItem();

            Product product = productRepository.findById(item.id())
                    .orElseThrow(() -> new IllegalArgumentException("item not found"));
           
            totalPrice.add(product.getPrice());

            orderItem.setProduct(product);
            orderItem.setNote(item.Note());
            orderItem.setOrder(orderEntity);
            List<OrderItemSupplement> supplemetsItem = new ArrayList<>();

            for (OrderItemSupplementRequest Supp : item.supplements()) {
                OrderItemSupplement orderItemSupplement = new OrderItemSupplement();

                SupplementProduct SP = supplementProductRepository
                        .findByProductIdAndSupplementId(product.getId(), Supp.id())
                        .orElseThrow(() -> new IllegalArgumentException("Supplement not available for this product"));
                orderItemSupplement.setOrderItem(orderItem);
                totalPrice.add(SP.getPrice());
                orderItemSupplement.setSupplementProduct(SP);

                supplemetsItem.add(orderItemSupplement);
            }
            orderItem.setSupplements(supplemetsItem);
            orderItem.setPrice(totalPrice);
            newOrderItem.add(orderItem);
        }
        

        Session newsSession =   new Session();
        
        RestaurantTable table = new RestaurantTable();
        table.setName(order.tableName());

        newsSession.setTable(table);



        orderEntity.setSession(newsSession);
        orderEntity.setItems(newOrderItem);
        orderEntity.setType(OrderType.DINE_IN);


    }
}