package com.ordex.backend.cashier.service;

import com.ordex.backend.cashier.dto.*;
import com.ordex.backend.cashier.mappingDto.OrdersMapping;
import com.ordex.backend.common.entity.OrderItem;
import com.ordex.backend.common.entity.RestaurantTable;
import com.ordex.backend.common.entity.Session;
import com.ordex.backend.common.enums.OrderStatus;
import com.ordex.backend.common.repository.OrderItemRepository;
import com.ordex.backend.common.repository.OrderRepository;
import com.ordex.backend.common.repository.RestaurantTableRepository;
import com.ordex.backend.common.repository.SessionRepository;
import jakarta.persistence.Table;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import java.math.BigDecimal;
import java.util.List;

@Service
@RequiredArgsConstructor
public class CashierServiceImpl implements CashierService{
    private final RestaurantTableRepository restaurantTableRepository;
    private final SessionRepository sessionRepository;
    private final OrderRepository orderRepository;
    private final OrdersMapping ordersMapping;
//    private  final OrderItemRepository orderItemRepository;
//    private final UserRepository userRepository; // testing purpose

    public TablesResponse getAllRestaurantTable()
    {
        List<RestaurantTable> entityList = restaurantTableRepository.findAll();

        List<TableInfo> TablesInfo = entityList.stream().map(entityInfo -> new TableInfo(entityInfo.getId(), entityInfo.getName(),
                                                                                                        entityInfo.getStatus()
                                                                                                        , entityInfo.getNeedAttention())).toList();
        int availableCount,occupiedCount,needsAttentionCount;

        availableCount = restaurantTableRepository.countByStatusFalse();
        occupiedCount = restaurantTableRepository.countByStatusTrue();
        needsAttentionCount = restaurantTableRepository.countByNeedAttentionTrue();

        return (new TablesResponse(TablesInfo, availableCount, occupiedCount, needsAttentionCount));
    };



    public SessionBillResponse getBill(long tableId){

        Session session = sessionRepository.findByTable_IdAndEndedAtIsNull(tableId).orElseThrow(()  -> new ResponseStatusException(
                HttpStatus.NOT_FOUND, "The session that have this table does not exist"));

        TableInfo tableInfo = new TableInfo(session.getTable().getId(), session.getTable().getName(), session.getTable().getStatus(), session.getTable().getNeedAttention());

        List<OrdersInfoResponse> orders = ordersMapping.getOrdersInfoResponseDto(session.getId());

        BigDecimal total = orders.stream()
                .filter(order -> order.status() != OrderStatus.FAILED)
                .flatMap(order -> order.items().stream())
                .map(item -> item.price().add(item.supplementationPrice()))
                .reduce(BigDecimal.ZERO, BigDecimal::add);

        return new SessionBillResponse(
                session.getId(),
                tableInfo,
                session.getStartedAt(),
                session.getWaiter().getUsername(),
                orders,
                total
        );
    }

}
