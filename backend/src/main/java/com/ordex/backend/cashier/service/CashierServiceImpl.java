package com.ordex.backend.cashier.service;

import com.ordex.backend.cashier.dto.*;
import com.ordex.backend.common.enums.EventType;
import com.ordex.backend.cashier.mappingDto.OrdersMapping;
import com.ordex.backend.cashier.mappingDto.PaymentAmounts;
import com.ordex.backend.common.entity.*;
import com.ordex.backend.common.enums.OrderStatus;
import com.ordex.backend.common.enums.OrderType;
import com.ordex.backend.common.enums.UserRole;
import com.ordex.backend.common.exception.ApiException;
import com.ordex.backend.common.repository.OrderRepository;
import com.ordex.backend.common.repository.RestaurantTableRepository;
import com.ordex.backend.common.repository.SessionRepository;
import com.ordex.backend.common.sse.dto.OrderStatusAndId;
import com.ordex.backend.common.sse.dto.SseSessionClose;
import com.ordex.backend.common.sse.event.SseEvent;
import jakarta.transaction.Transactional;
import lombok.RequiredArgsConstructor;
import org.springframework.context.ApplicationEventPublisher;
import org.springframework.http.HttpStatus;
import com.ordex.backend.common.sse.dto.SseOrderStatusChanged;
import org.springframework.stereotype.Service;
import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;
import java.util.Map;
import com.ordex.backend.common.repository.StaffAccountRepository;

@Service
@Transactional
@RequiredArgsConstructor
public class CashierServiceImpl implements CashierService {
    private final RestaurantTableRepository restaurantTableRepository;
    private final OrderRepository orderRepository;
    private final SessionRepository sessionRepository;
    private final OrdersMapping ordersMapping;
    private final StaffAccountRepository staffAccountRepository;
    private final ApplicationEventPublisher eventPublisher;

    private void recordOrderAmount(Order order) {
        BigDecimal subtotal = ordersMapping.calculateOrderTotal(List.of(order.getId())).get(order.getId());
        order.setPaidAmount(PaymentAmounts.total(subtotal));
    }

    private StaffAccount getCashierStaffAccount(long cashierId) {
        return staffAccountRepository.findByUserId(cashierId)
                .orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "CASHIER_NOT_FOUND"));
    }

    private Session lockSessionForOrder(long orderId) {
        long sessionId = orderRepository.findSessionIdByOrderId(orderId)
                .orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "ORDER_NOT_FOUND"));
        return sessionRepository.findBySessionIdForUpdate(sessionId)
                .orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "SESSION_NOT_FOUND"));
    }

    @Override
    public RestaurantTableResponse getAllRestaurantTable() {
        List<RestaurantTable> entityList = restaurantTableRepository.findAll();

        List<RestaurantTableInfo> tablesInfo = entityList.stream()
                .map(table -> new RestaurantTableInfo(table.getId(), table.getName(), table.getStatus(),
                        table.getNeedAttention()))
                .toList();
        int availableCount = 0;
        int occupiedCount = 0;
        int needsAttentionCount = 0;

        for (RestaurantTableInfo table : tablesInfo) {
            if (Boolean.FALSE.equals(table.status())) {
                availableCount++;
            }
            if (Boolean.TRUE.equals(table.status())) {
                occupiedCount++;
            }
            if (Boolean.TRUE.equals(table.needAttention())) {
                needsAttentionCount++;
            }
        }

        return new RestaurantTableResponse(tablesInfo, availableCount, occupiedCount, needsAttentionCount);
    }

    @Override
    public SessionBillResponse getBill(long tableId) {

        Session session = sessionRepository.findByTable_IdAndEndedAtIsNull(tableId).orElseThrow(() -> new ApiException(
                HttpStatus.NOT_FOUND, "ACTIVE_SESSION_NOT_FOUND"));

        RestaurantTableInfo restaurantTableInfo = new RestaurantTableInfo(
                session.getTable().getId(),
                session.getTable().getName(),
                session.getTable().getStatus(),
                session.getTable().getNeedAttention());

        List<OrdersInfoResponse> orders = ordersMapping.getOrdersInfoResponseDto(session.getId());

        BigDecimal total = orders.stream()
                .filter(order -> (order.status() != OrderStatus.FAILED
                        && order.status() != OrderStatus.PAID
                        && order.status() != OrderStatus.UNKNOWN))
                .flatMap(order -> order.items().stream())
                .map(item -> item.price()
                        .add(item.supplementationPrice())
                        .multiply(BigDecimal.valueOf(item.quantity())))
                .reduce(BigDecimal.ZERO, (a, b) -> a.add(b));

        BigDecimal taxPrice = PaymentAmounts.tax(total);
        return new SessionBillResponse(
                session.getId(),
                restaurantTableInfo,
                session.getStartedAt(),
                session.getWaiterStaffAccount().getUserProfile().getFirstName() + " "
                        + session.getWaiterStaffAccount().getUserProfile().getLastName(),
                orders,
                total,
                taxPrice);
    }

    @Override
    public void setTablePayService(long sessionId, long cashierId) {
        Session session = sessionRepository.findBySessionIdForUpdate(sessionId).orElseThrow(() -> new ApiException(
                HttpStatus.NOT_FOUND, "ACTIVE_SESSION_NOT_FOUND"));

        if (session.getTable() == null) {
            throw new ApiException(HttpStatus.CONFLICT, "INVALIDE_SESSION_TYPE");
        }

        if (session.getEndedAt() != null) {
            throw new ApiException(HttpStatus.CONFLICT, "SESSION_IS_ALREADY_ENDED");
        }

        StaffAccount cashierStaffAccount = getCashierStaffAccount(cashierId);
        List<Order> orders = orderRepository.findBySessionId(sessionId);
        if (orders.isEmpty())
            throw new ApiException(HttpStatus.NOT_FOUND, "NO_ORDER_FOUND PAY_REJECTED");

        if (orders.stream().anyMatch(order -> order.getStatus() != OrderStatus.PAID
                && order.getStatus() != OrderStatus.FAILED
                && order.getStatus() != OrderStatus.PREPARED
                && order.getStatus() != OrderStatus.SERVED)) {
            throw new ApiException(HttpStatus.CONFLICT, "PAY_REJECTED");
        }
        List<Order> payableOrders = orders.stream()
                .filter(order -> order.getStatus() == OrderStatus.PREPARED
                        || order.getStatus() == OrderStatus.SERVED)
                .toList();
        if (payableOrders.isEmpty()) {
            throw new ApiException(HttpStatus.CONFLICT, "PAY_REJECTED");
        }

        Map<Long, BigDecimal> orderSubtotals = ordersMapping.calculateOrderTotal(
                payableOrders.stream().map(order -> order.getId()).toList());

        List<UserRole> roles = List.of(UserRole.CASHIER, UserRole.MANAGER, UserRole.WAITER);

        BigDecimal runningSubtotal = BigDecimal.ZERO;
        BigDecimal paymentTotal = BigDecimal.ZERO;
        LocalDateTime paidAt = LocalDateTime.now();
        for (Order order : payableOrders) {
            runningSubtotal = runningSubtotal.add(orderSubtotals.get(order.getId()));

            BigDecimal roundedTotal = PaymentAmounts.total(runningSubtotal);
            order.setPaidAmount(roundedTotal.subtract(paymentTotal));
            paymentTotal = roundedTotal;
            order.setStatus(OrderStatus.PAID);
            order.setPaidAt(paidAt);
            order.setCashierAccount(cashierStaffAccount);
        }

        session.setEndedAt(paidAt);
        RestaurantTable table = session.getTable();
        table.setStatus(false);
        table.setNeedAttention(false);

        eventPublisher.publishEvent(new SseEvent(
                cashierId,
                roles,
                EventType.SESSION_CLOSED,
                new SseSessionClose(sessionId, LocalDateTime.now())));

    }

    @Override
    public LiveOrdersResponse getOrders() {
        List<LiveOrder> liveOrders = ordersMapping.getLiveOrders();
        int dinIn = 0;
        int takeAway = 0;
        int countNew = 0;
        int countPreparing = 0;
        int countReady = 0;

        for (LiveOrder order : liveOrders) {
            if (order.orderType() == OrderType.TAKEAWAY)
                takeAway++;
            else
                dinIn++;
            switch (order.status()) {
                case IDLE:
                    countNew++;
                    break;
                case PREPARING:
                    countPreparing++;
                    break;
                case PREPARED:
                case SERVED:
                    countReady++;
                    break;
                default:
                    break;
            }
        }

        return new LiveOrdersResponse(
                takeAway,
                dinIn,
                (takeAway + dinIn),
                countNew,
                countPreparing,
                countReady,
                liveOrders);
    }

    @Override
    public void setOrderTakeAwayPayedService(long orderId, Long cashierId) {

        Session session = lockSessionForOrder(orderId);
        Order order = orderRepository.findByOrderIdForUpdate(orderId).orElseThrow(
                () -> new ApiException(HttpStatus.NOT_FOUND, "ORDER_NOT_FOUND"));

        if (order.getPaidAt() != null)
            throw new ApiException(HttpStatus.CONFLICT, "ORDER_ALREADY_PAID");
        else if (order.getType() != OrderType.TAKEAWAY)
            throw new ApiException(HttpStatus.CONFLICT, "REFUSE_PAYED_ORDER");
        else {
            List<UserRole> roles = List.of(UserRole.CASHIER, UserRole.MANAGER, UserRole.WAITER);
            if (session.getEndedAt() != null) {
                throw new ApiException(HttpStatus.CONFLICT, "SESSION_IS_ALREADY_ENDED");
            }
            StaffAccount cashierAccount = getCashierStaffAccount(cashierId);

            if (order.getStatus() != OrderStatus.PREPARED && order.getStatus() != OrderStatus.SERVED)
                throw new ApiException(HttpStatus.CONFLICT, "PAY_REJECTED");
            order.setPaidAt(LocalDateTime.now());
            order.setStatus(OrderStatus.PAID);
            order.setCashierAccount(cashierAccount);

            recordOrderAmount(order);

            long countSessionOrder = orderRepository.countBySession_IdAndSession_EndedAtIsNullAndStatusNotIn(
                    order.getSession().getId(), List.of(OrderStatus.PAID, OrderStatus.FAILED, OrderStatus.UNKNOWN));
            
            if (countSessionOrder == 0) {
                session.setEndedAt(LocalDateTime.now());
                System.out.println("Session is closed, no more active orders for this session.\n\n\n\n\n");
                eventPublisher.publishEvent(new SseEvent(
                        cashierId,
                        roles,
                        EventType.SESSION_CLOSED,
                        new SseSessionClose(session.getId(), LocalDateTime.now())));
            } else {
                eventPublisher.publishEvent(
                        new SseEvent(cashierId,
                                roles,
                                EventType.ORDER_PAID,
                                new SseOrderStatusChanged(
                                        order.getSession().getId(),
                                        List.of(new OrderStatusAndId(
                                                order.getId(),
                                                "Order is paid",
                                                order.getStatus(),
                                                order.getType(),
                                                order.getTable() == null ? null : order.getTable().getName())))));
            }

        }
    }

    @Override
    public void setTableOrderPayed(Long orderId, Long cashierId) {
        Session session = lockSessionForOrder(orderId);
        Order order = orderRepository.findByOrderIdForUpdate(orderId)
                .orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "ORDER_NOT_FOUND"));
        if (order.getPaidAt() != null)
            throw new ApiException(HttpStatus.CONFLICT, "ORDER_ALREADY_PAID");
        else if (order.getStatus() != OrderStatus.SERVED)
            throw new ApiException(HttpStatus.CONFLICT, "ORDER_NOT_READY_TO_PAY");
        else if (order.getType() != OrderType.DINE_IN)
            throw new ApiException(HttpStatus.CONFLICT, "REFUSE_PAYED_ORDER");
        else {
            List<UserRole> roles = List.of(UserRole.CASHIER, UserRole.MANAGER, UserRole.WAITER);

            if (session.getEndedAt() != null) {
                throw new ApiException(HttpStatus.CONFLICT, "SESSION_IS_ALREADY_ENDED");
            }
            StaffAccount cashier = getCashierStaffAccount(cashierId);

            order.setStatus(OrderStatus.PAID);
            order.setPaidAt(LocalDateTime.now());
            order.setCashierAccount(cashier);
            recordOrderAmount(order);

            long countSession = orderRepository.countBySession_IdAndSession_EndedAtIsNullAndStatusNotIn(
                    session.getId(), List.of(OrderStatus.PAID, OrderStatus.FAILED, OrderStatus.UNKNOWN));
            if (countSession == 0) {
                RestaurantTable table = order.getTable();

                session.setEndedAt(LocalDateTime.now());
                table.setStatus(false);
                table.setNeedAttention(false);

                eventPublisher.publishEvent(new SseEvent(
                        cashierId,
                        roles,
                        EventType.SESSION_CLOSED,
                        new SseSessionClose(session.getId(), LocalDateTime.now())));
            }
            else
            {
                eventPublisher.publishEvent(
                        new SseEvent(cashierId,
                                roles,
                                EventType.ORDER_PAID,
                                new SseOrderStatusChanged(
                                        order.getSession().getId(),
                                        List.of(new OrderStatusAndId(
                                                order.getId(),
                                                "Order is paid",
                                                order.getStatus(),
                                                order.getType(),
                                                order.getTable() == null ? null : order.getTable().getName())))));
            }

        }
    }

    @Override
    public RestaurantTableInfo setTablesAttentionService(Long cashierId, long tableId) {
        RestaurantTable table = restaurantTableRepository.findByIdForUpdate(tableId)
                .orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "TABLE_NOT_FOUND"));
        boolean changed = Boolean.TRUE.equals(table.getNeedAttention());
        table.setNeedAttention(false);

        RestaurantTableInfo restaurantTableInfo = new RestaurantTableInfo(
                table.getId(), table.getName(), table.getStatus(), false);
        if (changed) {
            List<UserRole> roles = List.of(UserRole.CASHIER, UserRole.MANAGER, UserRole.WAITER);
            eventPublisher.publishEvent(new SseEvent(cashierId, roles, EventType.TABLE_ATTENTION_SOLVED,
                    restaurantTableInfo));
        }
        return restaurantTableInfo;
    }

    @Override
    public void setServedOrderService(long orderId, Long cashierId) {
        Order order = orderRepository.findByOrderIdForUpdate(orderId)
                .orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "ORDER_NOT_FOUND"));
        if (order.getStatus() == OrderStatus.SERVED) {
            return;
        }
        if (order.getStatus() != OrderStatus.PREPARED) {
            throw new ApiException(
                    HttpStatus.CONFLICT,
                    "ORDER_NOT_READY_TO_SERVE");
        }

        List<UserRole> roles = List.of(UserRole.CASHIER, UserRole.MANAGER, UserRole.WAITER);
        order.setStatus(OrderStatus.SERVED);

        eventPublisher.publishEvent(new SseEvent(cashierId,
                roles,
                EventType.ORDER_STATUS_UPDATE,
                new SseOrderStatusChanged(
                        order.getSession().getId(),
                        List.of(new OrderStatusAndId(
                                order.getId(),
                                "Order is served",
                                order.getStatus(),
                                order.getType(),
                                order.getTable() == null ? null : order.getTable().getName())))));
    }

}
