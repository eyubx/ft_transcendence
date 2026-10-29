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
import org.springframework.http.HttpStatus;
import java.math.BigDecimal;
import java.util.*;

@Service
public class OrderService {
    private final ProductRepository productRepository;
    private final SupplementProductRepository supplementProductRepository;
    private final OrderRepository orderRepository;
    private final SessionRepository sessionRepository;
    private final SSEService sseService;
    private final RestaurantTableRepository restaurantTableRepository;

    public OrderService(RestaurantTableRepository restaurantTableRepository, SessionRepository sessionRepository,
            ProductRepository productRepository,
            SupplementProductRepository supplementProductRepository,
            OrderRepository orderRepository, SSEService sseService) {
        this.productRepository = productRepository;
        this.orderRepository = orderRepository;
        this.supplementProductRepository = supplementProductRepository;
        this.sessionRepository = sessionRepository;
        this.sseService = sseService;
        this.restaurantTableRepository = restaurantTableRepository;
    }

    @Transactional
    public void createOrder(OrderRequest order) {
        Order orderEntity = new Order();
        List<OrderItem> newOrderItem = new ArrayList<>();
        for (OrderItemRequest item : order.items()) {
            BigDecimal totalPrice = BigDecimal.ZERO;
            OrderItem orderItem = new OrderItem();

            Product product = productRepository.findById(item.id())
                    .orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, " not found"));

            totalPrice.add(product.getPrice());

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
                                () -> new RuntimeException("Supplement not available for this product"));
                orderItemSupplement.setOrderItem(orderItem);
                totalPrice.add(SP.getPrice());
                orderItemSupplement.setSupplementProduct(SP);

                supplemetsItem.add(orderItemSupplement);
            }

            orderItem.setSupplements(supplemetsItem);
            orderItem.setPrice(totalPrice);
            newOrderItem.add(orderItem);
        }
        Session session = sessionRepository.findById(3L)
                .orElseThrow(() -> new RuntimeException("Session not found"));

        orderEntity.setSession(session);
        orderEntity.setItems(newOrderItem);
        orderEntity.setType(order.type());

        if (order.type() == OrderType.DINE_IN) {

            RestaurantTable table = restaurantTableRepository.findById(order.table())
                    .orElseThrow(() -> new RuntimeException("table not found"));
            orderEntity.setTable(table);
        } else
            orderEntity.setTable(null);
        orderRepository.save(orderEntity);
        sseService.sendOrder(orderEntity.getId());
    }
}