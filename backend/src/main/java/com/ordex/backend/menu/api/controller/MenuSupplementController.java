package com.ordex.backend.menu.api.controller;

import java.util.List;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.ordex.backend.menu.projection.SupplementProjection;
import com.ordex.backend.menu.service.MenuSupplementService;

import lombok.RequiredArgsConstructor;

@RestController 
@RequestMapping("/api/menu")
@RequiredArgsConstructor 
public class MenuSupplementController {
    private final MenuSupplementService menuSupplementService;

    @GetMapping("/supplements")
    public List<SupplementProjection> getSupplements() {
        return  menuSupplementService.getSumpplements();
    }
}
