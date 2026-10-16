package com.ordex.backend.common.repository;

import com.ordex.backend.common.entity.Product;
import com.ordex.backend.menu.projection.ProductProjection;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;


@Repository
public interface ProductRepository extends JpaRepository<Product, Long> {
    List<ProductProjection> findProdcutsBy() ;
    List<ProductProjection> findAllByCategoryId(Long Id) ;
}
