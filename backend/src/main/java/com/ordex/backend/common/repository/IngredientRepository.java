package com.ordex.backend.common.repository;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import com.ordex.backend.common.entity.Ingredient;

public interface IngredientRepository
                extends JpaRepository<Ingredient, Long> {

        Page<Ingredient> findByActiveTrue(Pageable pageable);

        Page<Ingredient> findByActiveFalse(Pageable pageable);

        Page<Ingredient> findByActiveTrueAndNameContainingIgnoreCase(
                        String search,
                        Pageable pageable);

        Page<Ingredient> findByActiveFalseAndNameContainingIgnoreCase(
                        String search,
                        Pageable pageable);

        long countByActiveTrue();

        @Query("""
                            SELECT COUNT(i)
                            FROM Ingredient i
                            WHERE i.active = true
                              AND (
                                    i.expirationDate IS NULL
                                    OR i.expirationDate >= CURRENT_DATE
                                  )
                              AND i.availableQuantity IS NOT NULL
                              AND i.minimumStock IS NOT NULL
                              AND i.availableQuantity > 0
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