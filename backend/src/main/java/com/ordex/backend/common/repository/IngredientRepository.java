package com.ordex.backend.common.repository;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;

import com.ordex.backend.common.entity.Ingredient;

public interface IngredientRepository
        extends JpaRepository<Ingredient, Long> {

    Page<Ingredient> findByActiveTrue(Pageable pageable);

    Page<Ingredient> findByActiveFalse(Pageable pageable);

    Page<Ingredient> findByActiveTrueAndNameContainingIgnoreCase(
            String search,
            Pageable pageable
    );

    Page<Ingredient> findByActiveFalseAndNameContainingIgnoreCase(
            String search,
            Pageable pageable
    );
}
