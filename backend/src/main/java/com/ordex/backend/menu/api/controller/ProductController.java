package com.ordex.backend.menu.api.controller;

import org.springframework.web.bind.annotation.RestController;

import com.ordex.backend.menu.service.ProductService;
import org.springframework.web.bind.annotation.GetMapping;
import com.ordex.backend.menu.ProductProjection.*;
import java.util.List;

@RestController 
public class ProductController {
    private  final ProductService productService;
    public  ProductController(ProductService productService){
        this.productService = productService;
    }

    @GetMapping("/products")
    public List<ProductProjection> getProducts(){
        return productService.getProducts();
    }
    
}
