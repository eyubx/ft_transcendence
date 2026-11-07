package com.ordex.backend.common.repository;

import com.ordex.backend.common.entity.IngredientMovement;
import com.ordex.backend.common.enums.MovementType;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface IngredientMovementRepository
        extends JpaRepository<IngredientMovement, Long> {

    @Query("""
            SELECT m
            FROM IngredientMovement m
            WHERE (
                    :search = ''
                    OR LOWER(m.ingredient.name)
                       LIKE LOWER(CONCAT('%', :search, '%'))
                  )
              AND (
                    :movementType IS NULL
                    OR m.movementType = :movementType
                  )
            """)
    Page<IngredientMovement> findMovements(
            @Param("search") String search,
            @Param("movementType") MovementType movementType,
            Pageable pageable);

    List<IngredientMovement> findAllByOrderByCreatedAtDesc();

    List<IngredientMovement> findByIngredientIdOrderByCreatedAtDesc(
            Long ingredientId
    );

    long countByMovementType(MovementType movementType);
}
