package com.ordex.backend.menu.service;

import com.ordex.backend.common.entity.RestaurantTable;
import com.ordex.backend.common.repository.RestaurantTableRepository;
import org.springframework.stereotype.Service;
import lombok.RequiredArgsConstructor;
// import  com.ordex.backend.common.sse.*;
import java.util.*;

import com.ordex.backend.menu.projection.ResturantTableProjection;

import jakarta.transaction.Transactional;

@Service
@RequiredArgsConstructor
public class RestaurantTableService {
    private  final RestaurantTableRepository restaurantTableRepository;
    // private final SSEService sSEService;

    public List<ResturantTableProjection> getTable() {
        return restaurantTableRepository.findRestaurantTableBy();
    }

    @Transactional
    public void setNeddAttention(Long tableid) {
        RestaurantTable table = restaurantTableRepository.findById(tableid)
                .orElseThrow(() -> new RuntimeException("faild to setNeddAtention"));
        table.setNeedAttention(false);
        // sSEService.sendEvent()
        // i have to send and event to the waiter that the tables need an attentionor
    }
}
