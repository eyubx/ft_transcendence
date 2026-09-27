package com.ordex.backend.ingredients.service;

import org.springframework.data.domain.Page;

import com.ordex.backend.ingredients.api.dto.CreateIngredientRequest;
import com.ordex.backend.ingredients.api.dto.IngredientResponse;
import com.ordex.backend.ingredients.api.dto.UpdateIngredientRequest;

public interface ingredientsService {

    Page<IngredientResponse> getIngredients(
            String search,
            int page,
            int size
    );

    Page<IngredientResponse> getArchivedIngredients(
            String search,
            int page,
            int size
    );

    IngredientResponse getIngredient(Long id);

    IngredientResponse createIngredient(
            CreateIngredientRequest request
    );

    IngredientResponse updateIngredient(
            Long id,
            UpdateIngredientRequest request
    );

    void deleteIngredient(Long id);

    void restoreIngredient(Long id);
}
