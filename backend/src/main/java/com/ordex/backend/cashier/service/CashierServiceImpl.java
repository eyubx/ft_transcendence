package com.ordex.backend.cashier.service;

import com.ordex.backend.cashier.dto.*;
import com.ordex.backend.cashier.mappingDto.OrdersMapping;
import com.ordex.backend.common.entity.*;
import com.ordex.backend.common.enums.OrderStatus;
import com.ordex.backend.common.enums.OrderType;
import com.ordex.backend.common.enums.UserRole;
import com.ordex.backend.common.exception.ApiException;
import com.ordex.backend.common.repository.NotificationRepository;
import com.ordex.backend.common.repository.OrderRepository;
import com.ordex.backend.common.repository.RestaurantTableRepository;
import com.ordex.backend.common.repository.SessionRepository;
import com.ordex.backend.common.sse.dto.OrderStatusAndId;
import com.ordex.backend.common.sse.dto.SseOrderStatusChanged;
import com.ordex.backend.common.sse.dto.SseSessionClose;
import com.ordex.backend.common.sse.event.SseEvent;
import jakarta.transaction.Transactional;
import lombok.RequiredArgsConstructor;
import org.springframework.context.ApplicationEventPublisher;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

@Service
@Transactional
@RequiredArgsConstructor
public class CashierServiceImpl implements CashierService{
    private final RestaurantTableRepository restaurantTableRepository;
    private final OrderRepository orderRepository;
    private final SessionRepository sessionRepository;
    private final OrdersMapping ordersMapping;
    private final ShiftServiceImpl shiftService;
    private final NotificationRepository notificationRepository;
    private final ApplicationEventPublisher eventPublisher;

    @Override
    public RestaurantTableResponse getAllRestaurantTable()
    {
        List<RestaurantTable> entityList = restaurantTableRepository.findAll();

        List<RestaurantTableInfo> tablesInfo = entityList.stream()
                .map(table -> new RestaurantTableInfo(table.getId(), table.getName(), table.getStatus(), table.getNeedAttention()))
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
    public SessionBillResponse getBill(long tableId){

        Session session = sessionRepository.findByTable_IdAndEndedAtIsNull(tableId).orElseThrow(() -> new ApiException(
                HttpStatus.NOT_FOUND, "ACTIVE_SESSION_NOT_FOUND"));

        RestaurantTableInfo restaurantTableInfo = new RestaurantTableInfo(session.getTable().getId(), session.getTable().getName(), session.getTable().getStatus(), session.getTable().getNeedAttention());

        List<OrdersInfoResponse> orders = ordersMapping.getOrdersInfoResponseDto(session.getId());

        BigDecimal total = orders.stream()
                .filter(order -> order.status() != OrderStatus.FAILED)
                .flatMap(order -> order.items().stream())
                .map(item -> item.price().add(item.supplementationPrice()))
                .reduce(BigDecimal.ZERO, BigDecimal::add);

        return new SessionBillResponse(
                session.getId(),
                restaurantTableInfo,
                session.getStartedAt(),
                session.getWaiter().getUsername(),
                orders,
                total
        );
    }

    @Transactional
    @Override
    public void setPayService(long sessionId, long cashierId)
    {
        Session session = sessionRepository.findBySessionIdForUpdate(sessionId).orElseThrow(() ->  new ApiException(
                HttpStatus.NOT_FOUND , "ACTIVE_SESSION_NOT_FOUND"
        ));

        if (session.getTable() == null) {
            throw new ApiException(HttpStatus.CONFLICT, "USE_TAKEAWAY_PAYMENT_ENDPOINT");
        }

        if (session.getEndedAt() != null)
        {
            throw new ApiException(HttpStatus.CONFLICT , "SESSION_IS_ALREADY_ENDED" );
        }

        CashierShift shift = shiftService.getCashierShift(cashierId);
        List<Order> order = orderRepository.findBySessionId(sessionId);
        if (order.isEmpty())
            throw new  ApiException(HttpStatus.NOT_FOUND , "NO_ORDER_FOUND PAY_REJECTED");

        List<UserRole> roles = List.of(UserRole.CASHIER, UserRole.MANAGER, UserRole.WAITER);
        BigDecimal total = shift.getTotalSales();
        List<OrderStatusAndId> orderStatusAndIds = new ArrayList<>();
        for(Order o : order){
           if (o.getStatus() == OrderStatus.FAILED || o.getStatus() == OrderStatus.PAID )
               continue;

           o.setStatus(OrderStatus.PAID);
           o.setCashierShift(shift);
           o.setPaidAt(LocalDateTime.now());
            o.setCashier(shift.getCashier());
            total = total.add(ordersMapping.validatePrice(ordersMapping.calculateOrderItems(o)));
            orderStatusAndIds.add(new OrderStatusAndId(o.getId(), OrderStatus.PAID));
        }


        shift.setTotalSales(total);
        session.setEndedAt(LocalDateTime.now());


        RestaurantTable table = session.getTable();
        table.setStatus(false);
        table.setNeedAttention(false);

        eventPublisher.publishEvent(new SseEvent(cashierId,
                roles,
                "order status changed",
                new SseOrderStatusChanged(
                        sessionId,
                        orderStatusAndIds
                        )
        ));
        eventPublisher.publishEvent(new SseEvent(
                cashierId,
                roles,
                "table status changed",
                new RestaurantTableInfo(table.getId(), table.getName(), table.getStatus(), table.getNeedAttention())
        ));
        eventPublisher.publishEvent(new SseEvent(
                cashierId,
                roles,
                "session closed",
                new SseSessionClose(sessionId, LocalDateTime.now())
        ));

    }

    @Override
    public LiveOrdersResponse getOrders()
    {
        List<LiveOrder> liveOrders =  ordersMapping.getLiveOrders();
        int dinIn = 0;
        int takeAway = 0;
        int countNew = 0;
        int countPreparing = 0;
        int countReady = 0;
        BigDecimal totalPrice = BigDecimal.ZERO;

        for (LiveOrder order : liveOrders)
        {
            if (order.orderType() == OrderType.TAKEAWAY)
                takeAway++;
            else
                dinIn++;

            totalPrice = totalPrice.add(order.totalPrice());

            switch (order.status()) {
                case IDLE:
                    countNew++;
                    break;
                case PREPARING:
                    countPreparing++;
                    break;
                case PREPARED:
                    countReady++;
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
                totalPrice,
                liveOrders
        );
    }

    @Override
    public void setOrderTakeAwayPayedService(long orderId, Long cashierId){

        Order order = orderRepository.findByOrderIdForUpdate(orderId).orElseThrow(() ->  new ApiException(HttpStatus.NOT_FOUND, "ORDER_NOT_FOUND"));
        if (order.getPaidAt() != null)
            throw new ApiException(HttpStatus.CONFLICT, "ORDER_ALREADY_PAID");
        else if (order.getStatus() != OrderStatus.SERVED)
            throw new ApiException(HttpStatus.CONFLICT, "ORDER_NOT_READY_TO_PAY");
        else if (order.getType() == OrderType.DINE_IN)
            throw new ApiException(HttpStatus.CONFLICT, "REFUSE_PAYED_ORDER");
        else {
            Session session = sessionRepository.findBySessionIdForUpdate(order.getSession().getId()).orElseThrow(() ->  new ApiException(HttpStatus.NOT_FOUND, "SESSION_NOT_FOUND"));
            CashierShift shift = shiftService.getCashierShift(cashierId);
            if (session.getEndedAt() != null)
            {
                throw new ApiException(HttpStatus.CONFLICT , "SESSION_IS_ALREADY_ENDED" );
            }
            if(shift.getEndedAt() != null)
                throw new ApiException(HttpStatus.CONFLICT, "REFUSE_PAYED_ORDER_BECAUSE_SHIFT_ALREADY_ENDED");

            order.setPaidAt(LocalDateTime.now());
            order.setStatus(OrderStatus.PAID);
            order.setCashier(shift.getCashier());
            order.setCashierShift(shift);


            session.setEndedAt(LocalDateTime.now());
            shift.setCashier(order.getCashier());
            BigDecimal total = shift.getTotalSales();
            BigDecimal amount = ordersMapping.calculateOrderItems(order);
            total = total.add(amount);
            shift.setTotalSales(total);

            List<UserRole> roles = List.of(UserRole.CASHIER, UserRole.MANAGER, UserRole.WAITER);

            eventPublisher.publishEvent( new SseEvent(shift.getCashier()
                    .getId(),
                    roles ,
                    "order status changed",
                    new SseOrderStatusChanged(order.getSession().getId(),
                            List.of(new OrderStatusAndId(order.getId(), OrderStatus.PAID)))));
            eventPublisher.publishEvent(new SseEvent(
                    cashierId,
                    roles,
                    "session closed",
                    new SseSessionClose(session.getId(), LocalDateTime.now())
            ));

        }
    }

    @Override
    public RestaurantTableInfo setTablesAttentionService(Long cashierId , long tableId)
    {
        RestaurantTable table = restaurantTableRepository.findByIdForUpdate(tableId).orElseThrow(() ->  new ApiException(HttpStatus.NOT_FOUND, "TABLE_NOT_FOUND"));
        table.setNeedAttention(false);


        List<UserRole>  roles = new  ArrayList<>();
        roles.add(UserRole.CASHIER);
        roles.add(UserRole.MANAGER);
        roles.add(UserRole.WAITER);
        RestaurantTableInfo restaurantTableInfo = new RestaurantTableInfo(table.getId(), table.getName(), table.getStatus(), table.getNeedAttention());
        eventPublisher.publishEvent(new SseEvent(cashierId, roles, "table attention changed", restaurantTableInfo));
        return restaurantTableInfo;
    }

    @Override
    public List<NotificationResponse> getNotification(){

        LocalDate today = LocalDate.now();
        LocalDateTime start = today.atStartOfDay();
        LocalDateTime end = today.plusDays(1).atStartOfDay();

        List<Notification> notifications = notificationRepository.findByCreatedAtGreaterThanEqualAndCreatedAtLessThanAndRoleOrderByCreatedAtDescIdDesc(start, end , UserRole.CASHIER);

        return notifications.stream().map((not -> new NotificationResponse(
                not.getId(),
                not.getTitle(),
                not.getType(),
                not.getCreatedAt()
        ))).toList();
    }

    @Override
    public void setServedOrderService(long orderId, long cashierId){
        Order order = orderRepository.findByOrderIdForUpdate(orderId).orElseThrow(() ->  new ApiException(HttpStatus.NOT_FOUND, "ORDER_NOT_FOUND"));
        if (order.getStatus() == OrderStatus.SERVED)
        {
            return;
        }
        if (order.getStatus() != OrderStatus.PREPARED) {
            throw new ApiException(
                    HttpStatus.CONFLICT,
                    "ORDER_NOT_READY_TO_SERVE"
            );
        }

        List<UserRole> roles = List.of(UserRole.CASHIER, UserRole.MANAGER, UserRole.WAITER);
        order.setStatus(OrderStatus.SERVED);

        eventPublisher.publishEvent(new SseEvent(cashierId,
                roles,
                "order status changed",
                new SseOrderStatusChanged(order.getSession().getId(),
                        List.of(new OrderStatusAndId(order.getId(),OrderStatus.SERVED)))));

    }

}
