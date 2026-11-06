package com.ordex.backend.common.repository;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import com.ordex.backend.common.entity.Ingredient;

public interface IngredientRepository
        extends JpaRepository<Ingredient, Long> {

    // ============================================================
    // ARCHIVED INGREDIENTS
    // ============================================================

    Page<Ingredient> findByActiveFalse(Pageable pageable);

    Page<Ingredient> findByActiveFalseAndNameContainingIgnoreCase(
            String search,
            Pageable pageable);

    // ============================================================
    // ACTIVE INGREDIENTS
    // Search + Status + Pagination
    // ============================================================

    @Query("""
            SELECT i
            FROM Ingredient i
            WHERE i.active = true

              AND (
                    :search = ''
                    OR LOWER(i.name) LIKE LOWER(CONCAT('%', :search, '%'))
                  )

              AND (
                    :status = ''

                    OR (
                        :status = 'EXPIRED'
                        AND i.expirationDate IS NOT NULL
                        AND i.expirationDate < CURRENT_DATE
                    )

                    OR (
                        :status = 'OUT_OF_STOCK'
                        AND (
                            i.expirationDate IS NULL
                            OR i.expirationDate >= CURRENT_DATE
                        )
                        AND (
                            i.availableQuantity IS NULL
                            OR i.availableQuantity <= 0
                        )
                    )

                    OR (
                        :status = 'LOW_STOCK'
                        AND (
                            i.expirationDate IS NULL
                            OR i.expirationDate >= CURRENT_DATE
                        )
                        AND i.availableQuantity > 0
                        AND i.minimumStock IS NOT NULL
                        AND i.availableQuantity <= i.minimumStock
                    )

                    OR (
                        :status = 'IN_STOCK'
                        AND (
                            i.expirationDate IS NULL
                            OR i.expirationDate >= CURRENT_DATE
                        )
                        AND i.availableQuantity > 0
                        AND (
                            i.minimumStock IS NULL
                            OR i.availableQuantity > i.minimumStock
                        )
                    )
                  )
            """)
    Page<Ingredient> findActiveIngredients(
            @Param("search") String search,
            @Param("status") String status,
            Pageable pageable);

    // ============================================================
    // INVENTORY STATISTICS
    // ============================================================

    long countByActiveTrue();

    @Query("""
            SELECT COUNT(i)
            FROM Ingredient i
            WHERE i.active = true
              AND (
                    i.expirationDate IS NULL
                    OR i.expirationDate >= CURRENT_DATE
                  )
              AND i.availableQuantity > 0
              AND i.minimumStock IS NOT NULL
              AND i.availableQuantity <= i.minimumStock
            """)
    long countActiveLowStock();

    @Query("""
            SELECT COUNT(i)
            FROM Ingredient i
            WHERE i.active = true
              AND (
                    i.expirationDate IS NULL
                    OR i.expirationDate >= CURRENT_DATE
                  )
              AND (
                    i.availableQuantity IS NULL
                    OR i.availableQuantity <= 0
                  )
            """)
    long countActiveOutOfStock();

    @Query("""
            SELECT COUNT(i)
            FROM Ingredient i
            WHERE i.active = true
              AND i.expirationDate IS NOT NULL
              AND i.expirationDate < CURRENT_DATE
            """)
    long countActiveExpired();
}