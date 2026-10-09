package com.ordex.backend.menu.service;

import java.util.*;

import org.springframework.stereotype.Service;

import com.ordex.backend.common.repository.ProductRepository;
import com.ordex.backend.menu.api.dto.*;;


@Service 
public class ProductService {
    private  final ProductRepository productRepository;

    public  ProductService(ProductRepository productRepository){
        this.productRepository = productRepository;
    }
    public List<ProductResponse> getProducts() {
    return productRepository.findAll()
        .stream()
        .map(product -> new ProductResponse(
            product.getId(),
            product.getTitle(),
            product.getDescription(),
            product.getPrice(),
            product.getImage()
        ))
        .toList();
}
}
