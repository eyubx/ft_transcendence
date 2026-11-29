package com.ordex.backend.menu.service;

import org.springframework.stereotype.Service;
import com.ordex.backend.common.repository.OrderItemRepository;
import com.ordex.backend.common.repository.OrderRepository;
import com.ordex.backend.common.repository.ProductRepository;
import com.ordex.backend.common.repository.RestaurantTableRepository;
import com.ordex.backend.common.repository.SessionRepository;
import com.ordex.backend.common.repository.SupplementProductRepository;
import com.ordex.backend.common.sse.dto.OrderStatusAndId;
import com.ordex.backend.common.sse.dto.SseOrderStatusChanged;
import com.ordex.backend.common.sse.event.SseEvent;
import com.ordex.backend.common.entity.*;
import com.ordex.backend.common.enums.EventType;
import com.ordex.backend.common.enums.OrderStatus;
import com.ordex.backend.common.enums.OrderType;
import com.ordex.backend.common.enums.UserRole;
import com.ordex.backend.common.exception.ApiException;
import com.ordex.backend.menu.api.dto.*;
import lombok.RequiredArgsConstructor;

import org.springframework.context.ApplicationEventPublisher;
import org.springframework.http.HttpStatus;
import org.springframework.transaction.annotation.Transactional;

import java.util.*;

@Service
@RequiredArgsConstructor
public class OrderService {
        private final ProductRepository productRepository;
        private final SupplementProductRepository supplementProductRepository;
        private final OrderRepository orderRepository;
        private final OrderItemRepository orderItemRepository;
        private final SessionRepository sessionRepository;
        private final RestaurantTableRepository restaurantTableRepository;
        private final ApplicationEventPublisher eventPublisher;

        @Transactional(readOnly = true)
        public Map<Long, List<TrackedOrderItem>> getTrackedOrderItems(long waiterId, long sessionId) {
                Map<Long, List<TrackedOrderItem>> itemsByOrder = new HashMap<>();
                for (OrderItem item : orderItemRepository.findForOpenMenuSession(sessionId, waiterId)) {
                        itemsByOrder.computeIfAbsent(item.getOrder().getId(), id -> new ArrayList<>())
                                        .add(new TrackedOrderItem(item.getId(), item.getProduct().getTitle(),
                                                        item.getQuantity()));
                }
                return itemsByOrder;
        }

        @Transactional
        public InnerOrderService createOrder(Long waiterId, OrderRequest order) {
                Order orderEntity = new Order();
                List<OrderItem> newOrderItem = new ArrayList<>();


                Session session = sessionRepository.findById(order.sessionId())
                                .orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "Session not found"));
                
                if (session.getEndedAt() != null || (order.type() == OrderType.DINE_IN && (session.getTable() == null || session.getTable().getId() != order.table())))
                        throw new ApiException(HttpStatus.BAD_REQUEST, "Session is not valid for this table");
                if (session.getWaiterStaffAccount().getUser().getId() != waiterId)
                        throw new ApiException(HttpStatus.FORBIDDEN, "You are not the waiter of this session");
                for (OrderItemRequest item : order.items()) {
                        if (item.quantity() == null || item.quantity() < 1) {
                                throw new ApiException(HttpStatus.BAD_REQUEST, "QUANTITY_MUST_BE_POSITIVE");
                        }
                        OrderItem orderItem = new OrderItem();
                        Product product = productRepository.findById(item.id())
                                    .filter(p -> p.getDeletedAt() == null)
                                    .orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "Product not found"));
                        orderItem.setProduct(product);
                        orderItem.setNote(item.note());
                        orderItem.setQuantity(item.quantity());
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
                                orderItemSupplement.setSupplementProduct(SP);
                                orderItemSupplement.setPrice(SP.getPrice());
                                supplemetsItem.add(orderItemSupplement);
                        }

                        orderItem.setSupplements(supplemetsItem);
                        orderItem.setPrice(product.getPrice());
                        newOrderItem.add(orderItem);
                }
                orderEntity.setItems(newOrderItem);                
                orderEntity.setSession(session);
                orderEntity.setStatus(OrderStatus.IDLE);
                orderEntity.setType(order.type().equals(OrderType.DINE_IN) ? OrderType.DINE_IN : OrderType.TAKEAWAY);
                if (orderEntity.getType() == OrderType.DINE_IN) {
                        RestaurantTable table = restaurantTableRepository.findById(order.table())
                                        .orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "table not found"));
                        orderEntity.setTable(table);
                } else
                        orderEntity.setTable(null);
                orderRepository.save(orderEntity);

                eventPublisher.publishEvent(new SseEvent(waiterId,
                                List.of(UserRole.CHEF, UserRole.CASHIER, UserRole.MANAGER), EventType.ORDER_CREATED,
                                new SseOrderStatusChanged(
                                                orderEntity.getSession().getId(),
                                                List.of(new OrderStatusAndId(
                                                                orderEntity.getId(),
                                                                "Order is created",
                                                                orderEntity.getStatus(),
                                                                orderEntity.getType(),
                                                                orderEntity.getTable() == null ? null
                                                                                : orderEntity.getTable().getName())))));

                return new InnerOrderService(orderEntity.getId(),
                                orderEntity.getStatus(),
                                "order is pending",
                                orderEntity.getType(),
                                orderEntity.getTable() == null ? null
                                                : orderEntity.getTable().getName());
        }
}
