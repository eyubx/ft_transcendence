package com.ordex.backend.common.repository;

import com.ordex.backend.common.entity.IngredientMovement;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface IngredientMovementRepository extends JpaRepository<IngredientMovement, Long> {
    List<IngredientMovement> findByIngredientId(Long ingredientId);
    void deleteByIngredientId(Long ingredientId);
}
