
package com.ordex.backend.menu.api.controller;

import org.springframework.web.bind.annotation.RestController;

import com.ordex.backend.menu.projection.*;
import com.ordex.backend.menu.service.MenuProductService;

import lombok.RequiredArgsConstructor;

import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;

import java.util.List;

@RestController 
@RequestMapping("/api/menu")
@RequiredArgsConstructor 
@PreAuthorize("hasAnyAuthority('WAITER','MANAGER')")
public class MenuProductController {
    private  final MenuProductService productService;

    @GetMapping("/{id}/products")
    public List<ProductProjection> getProductsByCategoryId(@PathVariable Long id){
        return productService.getProducts(id);
    }
    
}
