package com.ordex.backend.common.repository;

import com.ordex.backend.common.entity.IngredientProduct;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.EntityGraph;

import java.util.List;

public interface IngredientProductRepository extends JpaRepository<IngredientProduct, Long> {
    @EntityGraph(attributePaths = "ingredient")
    List<IngredientProduct> findByProductId(Long productId);

    @EntityGraph(attributePaths = "ingredient")
    List<IngredientProduct> findByProductIdIn(List<Long> productIds);

    List<IngredientProduct> findByIngredientId(Long ingredientId);
}
