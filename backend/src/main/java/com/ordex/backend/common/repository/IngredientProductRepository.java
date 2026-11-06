package com.ordex.backend.common.repository;

import com.ordex.backend.common.entity.IngredientProduct;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface IngredientProductRepository extends JpaRepository<IngredientProduct, Long> {
    List<IngredientProduct> findByProductId(Long productId);
    List<IngredientProduct> findByIngredientId(Long ingredientId);
}