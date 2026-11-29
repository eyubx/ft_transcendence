package com.ordex.backend.menu.api.controller;

import java.util.List;

import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.ordex.backend.menu.projection.ResturantTableProjection;
import com.ordex.backend.menu.service.RestaurantTableService;

import lombok.RequiredArgsConstructor;

import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.PathVariable;

@RestController
@RequiredArgsConstructor
@RequestMapping("/api/menu/tables")
@PreAuthorize("hasAnyAuthority('WAITER','MANAGER')")
public class RestaurantTableController {
    private final RestaurantTableService restaurantTableService;

    @GetMapping("/")
    public List<ResturantTableProjection> getTable() {
        return restaurantTableService.getTable();
    }

    @PutMapping("/needattention/{id}")
    public void updateNeedAttention(@AuthenticationPrincipal Long waiterId, @PathVariable Long id) {
        restaurantTableService.setNeddAttention(id, waiterId);
    }
}