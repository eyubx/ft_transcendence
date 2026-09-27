package com.ordex.backend.common.repository;

import com.ordex.backend.common.entity.Ingredient;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface IngredientRepository extends JpaRepository<Ingredient, Long> {

    Page<Ingredient> findByActiveTrue(Pageable pageable);

    Page<Ingredient> findByActiveTrueAndNameContainingIgnoreCase(
            String name,
            Pageable pageable
    );

    Page<Ingredient> findByActiveFalse(Pageable pageable);

    Page<Ingredient> findByActiveFalseAndNameContainingIgnoreCase(
            String name,
            Pageable pageable
    );
}
