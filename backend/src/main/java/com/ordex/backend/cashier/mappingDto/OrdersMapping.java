package com.ordex.backend.cashier.mappingDto;


import com.ordex.backend.cashier.dto.OrderItemResponse;
import com.ordex.backend.cashier.dto.OrdersInfoResponse;
import com.ordex.backend.cashier.dto.SupplementResponse;
import com.ordex.backend.cashier.dto.LiveOrder;
import com.ordex.backend.cashier.interfaces.OrderAmount;
import com.ordex.backend.common.entity.*;
import com.ordex.backend.common.enums.OrderStatus;
import com.ordex.backend.common.exception.ApiException;
import com.ordex.backend.common.repository.OrderItemRepository;
import com.ordex.backend.common.repository.OrderRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Component;


import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.List;
import java.util.HashMap;
import java.util.Map;

@Component
@RequiredArgsConstructor
public class OrdersMapping {

    private final OrderRepository orderRepository;
    public BigDecimal validatePrice(BigDecimal price) {
        if (price == null || price.signum() < 0) {
            throw new ApiException(HttpStatus.CONFLICT, "INVALID_ITEM_PRICE");
        }
        return price;
    }

    private final OrderItemRepository orderItemRepository;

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

    private List<OrderItem> loadAndValidateOrderItems(List<Long> orderIds) {
        if (orderIds.isEmpty()) {
            return List.of();
        }

        List<OrderItem> items = orderItemRepository.findWithSupplementsByOrderIds(orderIds);

        // Check each saved price: a positive total can hide a negative item price.
        for (OrderItem item : items) {
            validatePrice(item.getPrice());

            for (OrderItemSupplement supplement : item.getSupplements()) {
                validatePrice(supplement.getPrice());
            }
        }
        return items;
    }

    private List<OrderItemResponse> getOrderItemList(Order order, List<OrderItem> allItems) {
        List<OrderItemResponse> responses = new ArrayList<>();

        // The items are already in memory; this loop does not query the database.
        for (OrderItem item : allItems) {
            if (item.getOrder().getId().equals(order.getId())) {
                responses.add(getOrderItemResponse(item));
            }
        }
        return responses;
    }


    public List<OrdersInfoResponse> getOrdersInfoResponseDto(long sessionId) {
        List<Order> order = orderRepository.findBySessionId(sessionId);

        if  (order.isEmpty()) {
            throw new ApiException(
                    HttpStatus.NOT_FOUND,
                    "SESSION_ORDERS_NOT_FOUND"
            );
        }
        List<Long> orderIds = order.stream().map(Order::getId).toList();
        List<OrderItem> allItems = loadAndValidateOrderItems(orderIds);

        return order.stream().map((orderTemp) -> new OrdersInfoResponse(
                orderTemp.getId(),
                orderTemp.getStatus(),
                getOrderItemList(orderTemp, allItems)
        )).toList();
    }


    public BigDecimal calculateAllOrderTotals(List<Long> orderIds) {

        HashMap<Long, BigDecimal> orderTotals = calculateOrderTotal(orderIds);

        BigDecimal total = BigDecimal.ZERO;
        for (Long orderId : orderIds) {

            total = total.add(orderTotals.get(orderId));
        }
        return total;

    }
    public HashMap<Long, BigDecimal> calculateOrderTotal(List<Long> orderIds) {
        HashMap<Long, BigDecimal> totals = new HashMap<>();
        if (orderIds.isEmpty()) {
            return totals;
        }

        // Validate individual prices before using the database sums for payment.
        loadAndValidateOrderItems(orderIds);

        HashMap<Long, BigDecimal> amount =  calculateSubTotalItem(orderIds);
        HashMap<Long, BigDecimal> amountSupplement = calculateSubTotalSupplement(orderIds);
        for (Long orderId : orderIds) {
            totals.put(orderId , amount.getOrDefault(orderId, BigDecimal.ZERO).add(amountSupplement.getOrDefault(orderId, BigDecimal.ZERO)));
        }
        return totals;
    }


    public HashMap<Long, BigDecimal> calculateSubTotalItem(List<Long> orderIds) {
        if (orderIds.isEmpty()) {
            return new HashMap<>();
        }

        List<OrderAmount> amount = orderItemRepository.sumOrderItem(orderIds);
        HashMap<Long, BigDecimal> subTotalsItem = new HashMap<>();
        for (OrderAmount orderAmount : amount) {
            subTotalsItem.put(orderAmount.getOrderId(), validatePrice(orderAmount.getAmount()));
        }
        return subTotalsItem;
    }

    public HashMap<Long, BigDecimal> calculateSubTotalSupplement(List<Long> orderIds)
    {
        if (orderIds.isEmpty()) {
            return new HashMap<>();
        }

        List<OrderAmount> amountSupplement = orderItemRepository.sumSupplementItem(orderIds);
        HashMap<Long, BigDecimal> subTotalsSupplement = new HashMap<>();

        for (OrderAmount orderAmount : amountSupplement) {
            subTotalsSupplement.put(orderAmount.getOrderId(), validatePrice(orderAmount.getAmount()));
        }
        return subTotalsSupplement;
    }

    public List<LiveOrder> getLiveOrders() {

        List<OrderStatus> orderStatuses = new ArrayList<>();
        orderStatuses.add(OrderStatus.IDLE);
        orderStatuses.add(OrderStatus.PREPARED);
        orderStatuses.add(OrderStatus.PREPARING);
        orderStatuses.add(OrderStatus.SERVED);
        
        List<Order> orders = orderRepository.findByStatus(orderStatuses); //data db
        if (orders.isEmpty()) {
            return List.of();
        }
        List<Long>  orderIds = orders.stream().map(Order::getId).toList();
        List<OrderItem> allItems = loadAndValidateOrderItems(orderIds);
        HashMap<Long, BigDecimal> subTotalsSupplement = calculateSubTotalSupplement(orderIds);
        HashMap<Long, BigDecimal> subTotalsItem =  calculateSubTotalItem(orderIds);

        List<LiveOrder> liveOrders = new ArrayList<>();
        for (Order order : orders) {
            BigDecimal subTotalSupp = subTotalsSupplement.getOrDefault(order.getId(), BigDecimal.ZERO);
            BigDecimal subTotalItem = subTotalsItem.getOrDefault(order.getId(), BigDecimal.ZERO);
            if (subTotalItem == null || subTotalSupp == null) { throw  new ApiException(HttpStatus.CONFLICT, "ORDER_PRICE_IS_NULL");}

            LiveOrder liveOrderTemp = new LiveOrder(
                    order.getId(),
                    order.getType() ,
                    order.getStatus(),
                    order.getCreatedAt(),
                    order.getTable() == null ? null : order.getTable().getName(),
                    subTotalItem.add(subTotalSupp),
                    subTotalItem.add(subTotalSupp).multiply(BigDecimal.valueOf(0.10)),
                    getOrderItemList(order, allItems));
            liveOrders.add(liveOrderTemp);
        }
        return liveOrders;
    }

}