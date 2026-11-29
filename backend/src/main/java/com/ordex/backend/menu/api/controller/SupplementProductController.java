package com.ordex.backend.menu.api.controller;

import java.util.List;
import java.util.Map;

import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.ordex.backend.menu.projection.SupplementProductProjection;
import com.ordex.backend.menu.service.SupplementProductService;

import lombok.RequiredArgsConstructor;

@RestController 
@RequestMapping("/api/menu")
@RequiredArgsConstructor 
@PreAuthorize("hasAnyAuthority('WAITER','MANAGER')")
public class SupplementProductController {
    private final SupplementProductService supplementProductService;

    @GetMapping("/products/{id}/supplementproduct")
    public Map<Object,List<SupplementProductProjection>> getSupplementProduct(@PathVariable Long id) {
        return  supplementProductService.getSupplementProduct(id);
    }
}
