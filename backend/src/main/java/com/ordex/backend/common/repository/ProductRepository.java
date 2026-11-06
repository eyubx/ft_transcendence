
package com.ordex.backend.common.repository;

import com.ordex.backend.common.entity.Product;
import com.ordex.backend.menu.projection.ProductProjection;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface ProductRepository extends JpaRepository<Product, Long> {
    List<ProductProjection> findProdcutsBy();

    @Query("""
                SELECT p FROM Product p
                WHERE p.category.id = :id
                AND NOT EXISTS(
                    SELECT ip FROM IngredientProduct ip
                    WHERE ip.product = p
                    AND ip.ingredient.availableQuantity >= requiredAmount
                    )
            """)
    List<ProductProjection> findAvialableProducts(@Param("id") Long id);

}
