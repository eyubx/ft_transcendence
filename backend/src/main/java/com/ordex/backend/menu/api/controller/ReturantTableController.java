package com.ordex.backend.menu.api.controller;

import java.util.List;

import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.ordex.backend.menu.projection.ResturantTableProjection;
import com.ordex.backend.menu.service.RestaurantTableService;

import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.GetMapping;

@RestController 
@RequiredArgsConstructor 
@RequestMapping("/api/menu")
public class ReturantTableController {
    private final RestaurantTableService restaurantTableService;

    @GetMapping("/tables")
    public List<ResturantTableProjection> getTable() {
        return  restaurantTableService.getTable();
    }
}
