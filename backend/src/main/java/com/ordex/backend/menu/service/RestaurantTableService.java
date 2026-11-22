package com.ordex.backend.menu.service;

import com.ordex.backend.cashier.dto.RestaurantTableInfo;
import com.ordex.backend.common.entity.RestaurantTable;
import com.ordex.backend.common.enums.UserRole;
import com.ordex.backend.common.repository.RestaurantTableRepository;
import com.ordex.backend.common.sse.event.SseEvent;

import org.springframework.context.ApplicationEventPublisher;
import org.springframework.stereotype.Service;
import lombok.RequiredArgsConstructor;
import java.util.*;


import com.ordex.backend.menu.projection.ResturantTableProjection;
import  com.ordex.backend.common.enums.EventType;
import jakarta.transaction.Transactional;

@Service
@RequiredArgsConstructor
public class RestaurantTableService {
    private  final RestaurantTableRepository restaurantTableRepository;
    private  final ApplicationEventPublisher eventPublisher;

    public List<ResturantTableProjection> getTable() {
        return restaurantTableRepository.findRestaurantTableBy();
    }

    @Transactional
    public void setNeddAttention(Long tableid , Long userId) {
        RestaurantTable table = restaurantTableRepository.findById(tableid)
                .orElseThrow(() -> new RuntimeException("faild to setNeddAtention"));
        table.setNeedAttention(false);

        eventPublisher.publishEvent(new SseEvent(userId, List.of(UserRole.CASHIER , UserRole.WAITER,UserRole.MANAGER ), EventType.TABLE_NEEDS_ATTENTION, 
                new RestaurantTableInfo(table.getId(), table.getName(), table.getStatus(), table.getNeedAttention())));
        // i have to send and event to the waiter that the tables need an attentionor
    }
}
