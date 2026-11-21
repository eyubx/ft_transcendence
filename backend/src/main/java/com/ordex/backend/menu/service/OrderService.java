package com.ordex.backend.menu.service;

import org.springframework.stereotype.Service;
import com.ordex.backend.common.repository.OrderRepository;
import com.ordex.backend.common.repository.ProductRepository;
import com.ordex.backend.common.repository.RestaurantTableRepository;
import com.ordex.backend.common.repository.SessionRepository;
import com.ordex.backend.common.repository.SupplementProductRepository;
import com.ordex.backend.common.entity.*;
import com.ordex.backend.common.enums.OrderType;
import com.ordex.backend.common.exception.ApiException;
import com.ordex.backend.menu.api.dto.*;
import jakarta.transaction.Transactional;
import lombok.RequiredArgsConstructor;

import org.springframework.http.HttpStatus;
import java.math.BigDecimal;
import java.util.*;

@Service
@RequiredArgsConstructor
public class OrderService {
    private final ProductRepository productRepository;
    private final SupplementProductRepository supplementProductRepository;
    private final OrderRepository orderRepository;
    private final SessionRepository sessionRepository;
    private final RestaurantTableRepository restaurantTableRepository;

    @Transactional
    public void createOrder(Long waiterId, OrderRequest order) {

        Order orderEntity = new Order();
        List<OrderItem> newOrderItem = new ArrayList<>();

        for (OrderItemRequest item : order.items()) {
            BigDecimal totalPrice = BigDecimal.ZERO;
            OrderItem orderItem = new OrderItem();
            Product product = productRepository.findById(item.id())
                    .orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "Product not found"));
            totalPrice = totalPrice.add(product.getPrice());

            orderItem.setProduct(product);
            orderItem.setNote(item.note());
            orderItem.setQuantity(BigDecimal.valueOf(item.quantity()));
            orderItem.setOrder(orderEntity);
            List<OrderItemSupplement> supplemetsItem = new ArrayList<>();
            for (OrderItemSupplementRequest Supp : item.supplements()) {
                OrderItemSupplement orderItemSupplement = new OrderItemSupplement();

                SupplementProduct SP = supplementProductRepository
                        .findByProductIdAndSupplementId(product.getId(), Supp.id())
                        .orElseThrow(
                                () -> new ApiException(HttpStatus.NOT_FOUND,
                                        "Supplement not available for this product"));
                orderItemSupplement.setOrderItem(orderItem);
                orderItemSupplement.setPrice(SP.getPrice());
                orderItemSupplement.setSupplementProduct(SP);
                totalPrice = totalPrice.add(SP.getPrice());

                supplemetsItem.add(orderItemSupplement);
            }

            orderItem.setSupplements(supplemetsItem);
            orderItem.setPrice(totalPrice);
            newOrderItem.add(orderItem);
        }
        orderEntity.setItems(newOrderItem);

        RestaurantTable table = restaurantTableRepository.findById(order.table())
                .orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "table not found"));
        System.out.println("order->sessionId-> : " + order.type());
                Session session = sessionRepository.findById(order.sessionId())
                .orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "Session not found"));
        orderEntity.setSession(session);
        orderEntity.setType(order.type());
        if (orderEntity.getType() == OrderType.DINE_IN)
            orderEntity.setTable(table);
        else
            orderEntity.setTable(null);
        orderRepository.save(orderEntity);
    }
}
