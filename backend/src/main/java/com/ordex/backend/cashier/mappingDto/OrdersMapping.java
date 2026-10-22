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
import java.util.HashMap;
import java.util.Map;

@Component
@RequiredArgsConstructor
public class OrdersMapping {

    private final OrderRepository orderRepository;
    private final OrderItemRepository orderItemRepository;

    public BigDecimal valffidatePrice(BigDecimal price) {
        if (price == null || price.signum() < 0) {
            throw new ApiException(HttpStatus.CONFLICT, "INVALID_ITEM_PRICE");
        }
        return price;
    }

    private List<SupplementResponse> getSupplementResponse(OrderItem orderItem) {
        return orderItem.getSupplements().stream()
                .map(orderedSupplement -> new SupplementResponse(
                        orderedSupplement.getSupplementProduct().getSupplement().getId(),
                        orderedSupplement.getSupplementProduct().getSupplement().getTitle(),
                        validatePrice(orderedSupplement.getPrice())
                ))
                .toList();
    }

    private OrderItemResponse getOrderItemResponse(OrderItem orderItem) {
        Product product = orderItem.getProduct();
        List<SupplementResponse> supplementResponse = getSupplementResponse(orderItem);

        BigDecimal totalSupplements = BigDecimal.ZERO;
        for (SupplementResponse supp : supplementResponse)
        {
            totalSupplements = totalSupplements.add(supp.price());
        }
        return new OrderItemResponse(orderItem.getId(),
                product.getId(),
                product.getTitle(),
                validatePrice(orderItem.getPrice()),
                orderItem.getNote(),
                supplementResponse,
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

    private BigDecimal calculateSupplementPrice(OrderItem orderItem) {
        List<OrderItemSupplement> supplements = orderItem.getSupplements();
        BigDecimal totalSupplements = BigDecimal.ZERO;
        for (OrderItemSupplement orderItemSupplement : supplements) {
            totalSupplements = totalSupplements.add(validatePrice(orderItemSupplement.getPrice()));
        }
        return totalSupplements;
    }
   public BigDecimal calculateOrderItems(Order order) {

       List<OrderItem> orderItems = orderItemRepository.findByOrderId(order.getId());
       BigDecimal total = BigDecimal.ZERO;
       for (OrderItem orderItem : orderItems) {
           total = total.add(calculateOrderItemTotal(orderItem));
       }
       return total;
   }

    public Map<Long, BigDecimal> calculateOrderTotals(List<Order> orders) {
        Map<Long, BigDecimal> totals = new HashMap<>();

        if (orders.isEmpty()) {
            return totals;
        }

        List<Long> orderIds = orders.stream().map(Order::getId).toList();
        // Fetch only this page's items and supplements, after orders have been paginated.
        List<OrderItem> items = orderItemRepository.findWithSupplementsByOrderIds(orderIds);
        for (OrderItem item : items) {
            totals.merge(item.getOrder().getId(), calculateOrderItemTotal(item), BigDecimal::add);
        }
        return totals;
    }

    private BigDecimal calculateOrderItemTotal(OrderItem item) {
        return validatePrice(item.getPrice()).add(calculateSupplementPrice(item));
    }

}
