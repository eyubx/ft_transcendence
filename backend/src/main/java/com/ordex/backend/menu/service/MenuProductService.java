
package com.ordex.backend.menu.service;

import java.util.*;

import org.springframework.stereotype.Service;

import com.ordex.backend.common.repository.ProductRepository;
import com.ordex.backend.menu.projection.*;

import lombok.RequiredArgsConstructor;


@Service 
@RequiredArgsConstructor 
public class MenuProductService {
    private  final ProductRepository productRepository;

    public  List<ProductProjection> getProducts(Long id) {
        return productRepository.findAvialableProducts(id);
    }
}
