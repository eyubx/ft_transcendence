package com.ordex.backend.menu.api;

import org.springframework.web.bind.annotation.RestController;

import com.ordex.backend.menu.projection.CategoryProjection;
import com.ordex.backend.menu.service.MenuCategoryService;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;

import java.util.*;

@RestController

@RequestMapping("/api/menu/categories")
public class MenuCategoryController {

    private final MenuCategoryService menuCategoryService;

    public MenuCategoryController(MenuCategoryService menuCategoryService){

        this.menuCategoryService = menuCategoryService;
    }

    @GetMapping("/")
    public List<CategoryProjection> getCategries() {
        return menuCategoryService.getCategries();
    }
}
