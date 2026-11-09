package com.ordex.backend.menu.service;

import com.ordex.backend.common.entity.RestaurantTable;
import com.ordex.backend.common.repository.RestaurantTableRepository;
import org.springframework.stereotype.Service;
import lombok.RequiredArgsConstructor;
import java.util.*;

import javax.management.RuntimeErrorException;

import com.ordex.backend.menu.projection.ResturantTableProjection;

import jakarta.transaction.Transactional;

@Service
@RequiredArgsConstructor
public class RestaurantTableService {
    public final RestaurantTableRepository restaurantTableRepository;

    public List<ResturantTableProjection> getTable() {
        return restaurantTableRepository.findRestaurantTableBy();
    }

    @Transactional
    public void setStatus(Long tableid) {
        RestaurantTable table = restaurantTableRepository.findById(tableid)
                .orElseThrow(() -> new RuntimeException("faild to setStatus"));
        table.setStatus(table.getStatus() ? false : true);
    }
    @Transactional
    public void setNeddAttention(Long tableid) {
        RestaurantTable table = restaurantTableRepository.findById(tableid)
                .orElseThrow(() -> new RuntimeException("faild to setNeddAtention"));
        table.setNeedAttention(table.getNeedAttention() ? false : true);
    }
}
