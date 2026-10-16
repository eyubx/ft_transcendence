package com.ordex.backend.menu.service;

import java.util.*;

import org.springframework.stereotype.Service;

import com.ordex.backend.common.repository.ProductRepository;
import com.ordex.backend.menu.projection.*;


@Service 
public class MenuProductService {
    private  final ProductRepository productRepository;

    public  MenuProductService(ProductRepository productRepository){
        this.productRepository = productRepository;
    }
    public List<ProductProjection> getProducts() {
        return productRepository.findProdcutsBy();
    }
    public  List<ProductProjection> getProductsByCategoryId(Long id) {
        System.out.println(id);
        return productRepository.findAllByCategoryId(id);
    }
}
