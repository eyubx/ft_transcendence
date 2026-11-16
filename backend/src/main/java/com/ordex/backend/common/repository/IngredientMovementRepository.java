package com.ordex.backend.common.repository;

import com.ordex.backend.common.entity.IngredientMovement;
import com.ordex.backend.common.enums.MovementType;
import com.ordex.backend.common.repository.projection.MovementStatsProjection;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.EntityGraph;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface IngredientMovementRepository
        extends JpaRepository<IngredientMovement, Long> {

    @EntityGraph(attributePaths = { "ingredient", "createdBy" })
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

    @EntityGraph(attributePaths = { "ingredient", "createdBy" })
    List<IngredientMovement> findByIngredientIdOrderByCreatedAtDesc(
            Long ingredientId
    );

    /**
     * One aggregate instead of five queries (total + one per type).
     */
    @Query(value = """
            SELECT COUNT(*) AS "totalMovements",
                   COUNT(*) FILTER (WHERE movement_type = 'PURCHASE')   AS "purchases",
                   COUNT(*) FILTER (WHERE movement_type = 'USAGE')      AS "usage",
                   COUNT(*) FILTER (WHERE movement_type = 'WASTE')      AS "waste",
                   COUNT(*) FILTER (WHERE movement_type = 'ADJUSTMENT') AS "adjustments"
            FROM ingredient_mouvements
            """, nativeQuery = true)
    MovementStatsProjection findMovementStats();
}
