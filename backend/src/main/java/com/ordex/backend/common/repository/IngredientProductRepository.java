package com.ordex.backend.common.repository;

import com.ordex.backend.common.entity.IngredientProduct;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface IngredientProductRepository extends JpaRepository<IngredientProduct, Long> {
    List<IngredientProduct> findByProductId(Long productId);

    List<IngredientProduct> findByIngredientId(Long ingredientId);
}