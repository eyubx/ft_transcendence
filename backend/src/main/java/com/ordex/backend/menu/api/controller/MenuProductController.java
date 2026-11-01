package com.ordex.backend.menu.api.controller;

import org.springframework.web.bind.annotation.RestController;

import com.ordex.backend.menu.projection.*;
import com.ordex.backend.menu.service.MenuProductService;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;

import java.util.List;

@RestController 
@RequestMapping("/api/menu")
public class MenuProductController {
    private  final MenuProductService productService;
    public  MenuProductController(MenuProductService productService){
        this.productService = productService;
    }

    @GetMapping("/products")
    public List<ProductProjection> getProducts(){
        return productService.getProducts();
    }
    @GetMapping("/{id}/products")
    public List<ProductProjection> getProductsByCategoryId(@PathVariable Long id){
        System.out.println("the request was reseived");
        return productService.getProductsByCategoryId(id);
    }
    
}
