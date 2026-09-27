package com.ordex.backend.ingredients.service;

import com.ordex.backend.common.entity.Ingredient;
import com.ordex.backend.common.entity.IngredientCategory;
import com.ordex.backend.common.entity.Supplier;
import com.ordex.backend.common.enums.StockStatus;
import com.ordex.backend.common.exception.ResourceNotFoundException;
import com.ordex.backend.common.repository.IngredientCategoryRepository;
import com.ordex.backend.common.repository.IngredientRepository;
import com.ordex.backend.common.repository.SupplierRepository;
import com.ordex.backend.ingredients.api.dto.CreateIngredientRequest;
import com.ordex.backend.ingredients.api.dto.IngredientResponse;
import com.ordex.backend.ingredients.api.dto.UpdateIngredientRequest;

import jakarta.transaction.Transactional;
import lombok.RequiredArgsConstructor;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class ingredientsServiceImpl implements ingredientsService {

        private final IngredientRepository ingredientRepository;
        private final SupplierRepository supplierRepository;
        private final IngredientCategoryRepository ingredientCategoryRepository;

        @Override
        public Page<IngredientResponse> getIngredients(
                        String search,
                        int page,
                        int size) {

                Pageable pageable = PageRequest.of(page, size);

                Page<Ingredient> ingredients;

                if (search == null || search.isBlank()) {

                        ingredients = ingredientRepository
                                        .findByActiveTrue(pageable);

                } else {

                        ingredients = ingredientRepository
                                        .findByActiveTrueAndNameContainingIgnoreCase(
                                                        search,
                                                        pageable);
                }

                return ingredients.map(this::toResponse);
        }

        @Override
        public Page<IngredientResponse> getArchivedIngredients(
                        String search,
                        int page,
                        int size) {

                Pageable pageable = PageRequest.of(page, size);

                Page<Ingredient> ingredients;

                if (search == null || search.isBlank()) {

                        ingredients = ingredientRepository
                                        .findByActiveFalse(pageable);

                } else {

                        ingredients = ingredientRepository
                                        .findByActiveFalseAndNameContainingIgnoreCase(
                                                        search,
                                                        pageable);
                }

                return ingredients.map(this::toResponse);
        }

        @Override
        public IngredientResponse getIngredient(Long id) {

                Ingredient ingredient = ingredientRepository.findById(id)
                                .orElseThrow(() -> new ResourceNotFoundException(
                                                "Ingredient not found: " + id));

                return toResponse(ingredient);
        }

        @Override
        public IngredientResponse createIngredient(
                        CreateIngredientRequest request) {

                IngredientCategory category = ingredientCategoryRepository
                                .findById(request.getCategoryId())
                                .orElseThrow(() -> new ResourceNotFoundException(
                                                "Category not found: "
                                                                + request.getCategoryId()));

                Supplier supplier = supplierRepository
                                .findById(request.getSupplierId())
                                .orElseThrow(() -> new ResourceNotFoundException(
                                                "Supplier not found: "
                                                                + request.getSupplierId()));

                Ingredient ingredient = Ingredient.builder()
                                .name(request.getName())
                                .category(category)
                                .supplier(supplier)
                                .availableQuantity(request.getQuantity())
                                .minimumStock(request.getMinimumStock())
                                .price(request.getPrice())
                                .unit(request.getUnit())
                                .build();

                Ingredient savedIngredient = ingredientRepository.save(ingredient);

                return toResponse(savedIngredient);
        }

        @Override
        public IngredientResponse updateIngredient(
                        Long id,
                        UpdateIngredientRequest request) {

                Ingredient ingredient = ingredientRepository.findById(id)
                                .orElseThrow(() -> new ResourceNotFoundException(
                                                "Ingredient not found: " + id));

                IngredientCategory category = ingredientCategoryRepository
                                .findById(request.getCategoryId())
                                .orElseThrow(() -> new ResourceNotFoundException(
                                                "Category not found: "
                                                                + request.getCategoryId()));

                Supplier supplier = supplierRepository
                                .findById(request.getSupplierId())
                                .orElseThrow(() -> new ResourceNotFoundException(
                                                "Supplier not found: "
                                                                + request.getSupplierId()));

                ingredient.setName(request.getName());
                ingredient.setCategory(category);
                ingredient.setSupplier(supplier);
                ingredient.setMinimumStock(request.getMinimumStock());
                ingredient.setPrice(request.getPrice());
                ingredient.setUnit(request.getUnit());

                Ingredient savedIngredient = ingredientRepository.save(ingredient);

                return toResponse(savedIngredient);
        }

        @Override
        @Transactional
        public void deleteIngredient(Long id) {

                Ingredient ingredient = ingredientRepository.findById(id)
                                .orElseThrow(() -> new ResourceNotFoundException(
                                                "Ingredient not found: " + id));

                ingredient.setActive(false);

                ingredientRepository.save(ingredient);
        }

        @Override
        @Transactional
        public void restoreIngredient(Long id) {

                Ingredient ingredient = ingredientRepository.findById(id)
                                .orElseThrow(() -> new ResourceNotFoundException(
                                                "Ingredient not found: " + id));

                ingredient.setActive(true);

                ingredientRepository.save(ingredient);
        }

        private StockStatus calculateStockStatus(
                        Ingredient ingredient) {

                Double quantity = ingredient.getAvailableQuantity();
                Double minimumStock = ingredient.getMinimumStock();

                if (quantity == null || quantity <= 0) {
                        return StockStatus.OUT_OF_STOCK;
                }

                if (minimumStock != null
                                && quantity <= minimumStock) {

                        return StockStatus.LOW_STOCK;
                }

                return StockStatus.IN_STOCK;
        }

        private IngredientResponse toResponse(
                        Ingredient ingredient) {

                return IngredientResponse.builder()
                                .id(ingredient.getId())
                                .name(ingredient.getName())
                                .category(ingredient.getCategory().getTitle())
                                .supplier(ingredient.getSupplier().getName())
                                .quantity(ingredient.getAvailableQuantity())
                                .price(ingredient.getPrice())
                                .minimumStock(ingredient.getMinimumStock())
                                .unit(ingredient.getUnit())
                                .stockStatus(calculateStockStatus(ingredient))
                                .build();
        }
}
