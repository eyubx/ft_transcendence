package com.ordex.backend.cashier.mappingDto;


import com.ordex.backend.cashier.dto.OrderItemResponse;
import com.ordex.backend.cashier.dto.OrdersInfoResponse;
import com.ordex.backend.cashier.dto.SupplementResponse;
import com.ordex.backend.common.entity.*;
import com.ordex.backend.common.exception.ApiException;
import com.ordex.backend.common.repository.OrderItemRepository;
import com.ordex.backend.common.repository.OrderRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Component;


import java.math.BigDecimal;
import java.util.List;

@Component
@RequiredArgsConstructor
public class OrdersMapping {

    private final OrderRepository orderRepository;
    private final OrderItemRepository orderItemRepository;


    private List<SupplementResponse> getSupplementResponse(OrderItem orderItem) {

        List<OrderItemSupplement> orderItemSupplementsList =
                orderItem.getSupplements();

        List<Supplement> supplementsList =
                orderItemSupplementsList.stream()
                        .map(OrderItemSupplement::getSupplement)
                        .toList();

        return supplementsList.stream()
                .map(supplement -> new SupplementResponse(
                        supplement.getId(),
                        supplement.getTitle(),
                        supplement.getPrice()
                ))
                .toList();
    }

    private OrderItemResponse getOrderItemResponse(OrderItem orderItem) {
        Product product = orderItem.getProduct();
        List<SupplementResponse> SupplementResponse = getSupplementResponse(orderItem);

        BigDecimal totalSupplements = SupplementResponse.stream().map(com.ordex.backend.cashier.dto.SupplementResponse::price)
                .reduce(BigDecimal.ZERO, BigDecimal::add);

        return new OrderItemResponse(orderItem.getId(),
                product.getId(),
                product.getTitle(),
                product.getPrice(),
                orderItem.getNote(),
                SupplementResponse,
                totalSupplements);
    }

    private List<OrderItemResponse> getOrderItemList(Order order) {

        return orderItemRepository.findByOrderId(order.getId()).stream().map(
                this::getOrderItemResponse).toList();
    }


    public List<OrdersInfoResponse> getOrdersInfoResponseDto(long sessionId) {
        List<Order> order = orderRepository.findBySessionId(sessionId);

        if  (order.isEmpty()) {
            throw new ApiException(
                    HttpStatus.NOT_FOUND,
                    "SESSION_ORDERS_NOT_FOUND"
            );
        }
        return order.stream().map((orderTemp) -> new OrdersInfoResponse(
                orderTemp.getId(),
                orderTemp.getStatus(),
                getOrderItemList(orderTemp)
        )).toList();
    }

}
