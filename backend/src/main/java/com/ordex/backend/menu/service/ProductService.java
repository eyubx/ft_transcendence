package com.ordex.backend.menu.service;

import java.util.*;

import org.springframework.stereotype.Service;
import com.ordex.backend.menu.ProductProjection.*;
import com.ordex.backend.common.repository.ProductRepository;


@Service 
public class ProductService {
    private  final ProductRepository productRepository;

    public  ProductService(ProductRepository productRepository){
        this.productRepository = productRepository;
    }
    public List<ProductProjection> getProducts() {
    return productRepository.findProdcutsBy();
}
}
