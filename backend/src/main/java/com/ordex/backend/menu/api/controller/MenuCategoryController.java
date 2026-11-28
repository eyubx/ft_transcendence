package com.ordex.backend.menu.api.controller;

import org.springframework.web.bind.annotation.RestController;

import com.ordex.backend.menu.projection.CategoryProjection;
import com.ordex.backend.menu.service.MenuCategoryService;

import lombok.RequiredArgsConstructor;

import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;

import java.util.*;

@RestController

@RequestMapping("/api/menu")
@RequiredArgsConstructor
public class MenuCategoryController {

    private final MenuCategoryService menuCategoryService;

    @PreAuthorize("hasAnyAuthority('WAITER','MANAGER')")
    @GetMapping("/categories")
    public List<CategoryProjection> getCategries() {
        return menuCategoryService.getCategries();
    }
}
