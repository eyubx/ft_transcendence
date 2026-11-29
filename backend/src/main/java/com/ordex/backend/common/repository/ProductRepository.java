
package com.ordex.backend.common.repository;

import com.ordex.backend.common.entity.Product;
import com.ordex.backend.menu.projection.ProductProjection;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.EntityGraph;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface ProductRepository extends JpaRepository<Product, Long> {
    boolean existsByCategoryId(Long categoryId);

    @Query("SELECT p FROM Product p WHERE p.deletedAt IS NULL")
    List<ProductProjection> findProdcutsBy();

    @EntityGraph(attributePaths = "category")
    @Query("""
            SELECT p FROM Product p
            WHERE p.deletedAt IS NULL
              AND (:search = '' OR LOCATE(LOWER(:search), LOWER(p.title)) > 0)
              AND (:categoryId IS NULL OR p.category.id = :categoryId)
            """)
    Page<Product> findManagedProducts(@Param("search") String search,
            @Param("categoryId") Long categoryId, Pageable pageable);

    @EntityGraph(attributePaths = "category")
    @Query("SELECT p FROM Product p WHERE p.deletedAt IS NULL ORDER BY p.id")
    List<Product> findActiveCatalogProducts();

    String AVAILABLE = """
            p.deletedAt IS NULL AND NOT EXISTS (
                SELECT ip FROM IngredientProduct ip
                WHERE ip.product = p AND ip.ingredient.availableQuantity < ip.requiredAmount
            )
            """;

    @Query("SELECT p.id FROM Product p WHERE " + AVAILABLE + " ORDER BY p.id")
    List<Long> findAvailableProductIds();

    @Query("SELECT p FROM Product p WHERE p.category.id = :id AND " + AVAILABLE)
    List<ProductProjection> findAvialableProducts(@Param("id") Long id);

}
