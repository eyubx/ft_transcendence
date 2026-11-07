package com.ordex.backend.menu.api.controller;

import java.util.List;

import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.ordex.backend.menu.projection.ResturantTableProjection;
import com.ordex.backend.menu.service.RestaurantTableService;

import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.PathVariable;

@RestController
@RequiredArgsConstructor
@RequestMapping("/api/menu/tables")
public class RetaurantTableController {
    private final RestaurantTableService restaurantTableService;

    @GetMapping("/")
    public List<ResturantTableProjection> getTable() {
        return restaurantTableService.getTable();
    }

    @PutMapping("/status/{id}")
    public void updateStatus(@PathVariable Long id) {
        restaurantTableService.setStatus(id);
    }
    @PutMapping("/needattention/{id}")
    public void updateNeedAttention(@PathVariable Long id) {
        restaurantTableService.setNeddAttention(id);
    }
}