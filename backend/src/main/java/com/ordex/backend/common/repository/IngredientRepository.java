package com.ordex.backend.common.repository;

import java.util.Optional;

import com.ordex.backend.common.entity.Ingredient;
import com.ordex.backend.common.repository.projection.InventoryStatsProjection;

import jakarta.persistence.LockModeType;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.EntityGraph;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Lock;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

public interface IngredientRepository
        extends JpaRepository<Ingredient, Long> {

    // ============================================================
    // ACTIVE INGREDIENTS
    // Search + Status + Pagination
    //
    // @EntityGraph loads category and supplier in the same query, so the
    // response mapper no longer triggers two extra SELECTs per row (N+1).
    // ============================================================

    @EntityGraph(attributePaths = { "category", "supplier" })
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
    // LOCKED READ FOR STOCK CHANGES
    //
    // SELECT ... FOR UPDATE: the row is locked until the transaction ends, so
    // two concurrent movements can no longer read the same quantity and
    // overwrite each other (lost update).
    // ============================================================

    @Lock(LockModeType.PESSIMISTIC_WRITE)
    @Query("SELECT i FROM Ingredient i WHERE i.id = :id")
    Optional<Ingredient> findByIdForUpdate(@Param("id") Long id);

    // ============================================================
    // DUPLICATE NAME GUARD
    // ============================================================

    boolean existsByActiveTrueAndNameIgnoreCase(String name);

    boolean existsByActiveTrueAndNameIgnoreCaseAndIdNot(String name, Long id);

    // ============================================================
    // INVENTORY STATISTICS
    //
    // One aggregate instead of five queries. The predicates mirror the
    // status rules used by findActiveIngredients so the list and the counters
    // can never disagree.
    // ============================================================

    @Query(value = """
            SELECT COUNT(*) AS "totalIngredients",
                   COUNT(*) FILTER (
                       WHERE (expiration_date IS NULL OR expiration_date >= CURRENT_DATE)
                         AND available_quantity > 0
                         AND minimum_stock IS NOT NULL
                         AND available_quantity <= minimum_stock
                     ) AS "lowStock",
                   COUNT(*) FILTER (
                       WHERE (expiration_date IS NULL OR expiration_date >= CURRENT_DATE)
                         AND (available_quantity IS NULL OR available_quantity <= 0)
                     ) AS "outOfStock",
                   COUNT(*) FILTER (
                       WHERE expiration_date IS NOT NULL
                         AND expiration_date < CURRENT_DATE
                     ) AS "expired"
            FROM ingredients
            WHERE active = true
            """, nativeQuery = true)
    InventoryStatsProjection findInventoryStats();
}
