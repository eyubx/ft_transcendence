package com.ordex.backend.menu.service;

import com.ordex.backend.common.repository.RestaurantTableRepository;
import org.springframework.stereotype.Service;

import lombok.RequiredArgsConstructor;
import  java.util.*;
import com.ordex.backend.menu.projection.ResturantTableProjection;


@Service
@RequiredArgsConstructor 
public class RestaurantTableService {
    public  final RestaurantTableRepository restaurantTableRepository;

    public List<ResturantTableProjection> getTable() {
        return restaurantTableRepository.findRestaurantTableBy();
    }
}
