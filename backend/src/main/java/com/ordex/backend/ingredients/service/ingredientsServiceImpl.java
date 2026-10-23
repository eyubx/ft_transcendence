package com.ordex.backend.ingredients.service;

import java.time.LocalDate;

import com.ordex.backend.common.entity.Ingredient;
import com.ordex.backend.common.entity.IngredientCategory;
import com.ordex.backend.common.entity.IngredientMovement;
import com.ordex.backend.common.entity.Supplier;
import com.ordex.backend.common.enums.MovementType;
import com.ordex.backend.common.enums.StockStatus;
import com.ordex.backend.common.exception.ResourceNotFoundException;
import com.ordex.backend.common.repository.IngredientCategoryRepository;
import com.ordex.backend.common.repository.IngredientMovementRepository;
import com.ordex.backend.common.repository.IngredientRepository;
import com.ordex.backend.common.repository.SupplierRepository;
import com.ordex.backend.ingredients.api.dto.CreateIngredientRequest;
import com.ordex.backend.ingredients.api.dto.IngredientResponse;
import com.ordex.backend.ingredients.api.dto.UpdateIngredientRequest;

import jakarta.transaction.Transactional;
import lombok.RequiredArgsConstructor;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class ingredientsServiceImpl implements ingredientsService {

        private final IngredientRepository ingredientRepository;
        private final SupplierRepository supplierRepository;
        private final IngredientCategoryRepository ingredientCategoryRepository;
        private final IngredientMovementRepository ingredientMovementRepository;

        // =========================
        // GET ACTIVE INGREDIENTS
        // =========================
        @Override
        public Page<IngredientResponse> getIngredients(
                        Pageable pageable,
                        String search) {

                if (search == null || search.isBlank()) {
                        return ingredientRepository
                                        .findByActiveTrue(pageable)
                                        .map(this::toResponse);
                }

                return ingredientRepository
                                .findByActiveTrueAndNameContainingIgnoreCase(
                                                search.trim(),
                                                pageable)
                                .map(this::toResponse);
        }

        // =========================
        // GET ARCHIVED INGREDIENTS
        // =========================
        @Override
        public Page<IngredientResponse> getArchivedIngredients(
                        Pageable pageable,
                        String search) {

                if (search == null || search.isBlank()) {
                        return ingredientRepository
                                        .findByActiveFalse(pageable)
                                        .map(this::toResponse);
                }

                return ingredientRepository
                                .findByActiveFalseAndNameContainingIgnoreCase(
                                                search.trim(),
                                                pageable)
                                .map(this::toResponse);
        }

        // =========================
        // GET BY ID
        // =========================
        @Override
        public IngredientResponse getIngredient(Long id) {

                Ingredient ingredient = ingredientRepository
                                .findById(id)
                                .orElseThrow(() -> new ResourceNotFoundException(
                                                "Ingredient not found: " + id));

                return toResponse(ingredient);
        }

        // =========================
        // CREATE
        // =========================
        @Override
        @Transactional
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
                                .expirationDate(request.getExpirationDate())
                                .active(true)
                                .build();

                Ingredient savedIngredient = ingredientRepository.save(ingredient);

                /*
                 * Create initial PURCHASE movement
                 * when initial quantity is greater than zero.
                 */
                if (request.getQuantity() != null
                                && request.getQuantity() > 0) {

                        IngredientMovement movement = IngredientMovement.builder()
                                        .movementType(MovementType.PURCHASE)
                                        .quantityChange(
                                                        request.getQuantity())
                                        .price(request.getPrice())
                                        .reason("Initial stock")
                                        .ingredient(savedIngredient)
                                        .build();

                        ingredientMovementRepository.save(movement);
                }

                return toResponse(savedIngredient);
        }

        // =========================
        // UPDATE
        // =========================
        @Override
        @Transactional
        public IngredientResponse updateIngredient(
                        Long id,
                        UpdateIngredientRequest request) {

                Ingredient ingredient = ingredientRepository
                                .findById(id)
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

                Double oldQuantity = ingredient.getAvailableQuantity();

                ingredient.setName(request.getName());
                ingredient.setCategory(category);
                ingredient.setSupplier(supplier);
                ingredient.setMinimumStock(
                                request.getMinimumStock());
                ingredient.setPrice(request.getPrice());
                ingredient.setUnit(request.getUnit());

                /*
                 * Update quantity and create an
                 * adjustment movement when needed.
                 */
                if (request.getQuantity() != null) {

                        Double newQuantity = request.getQuantity();

                        double quantityDifference = newQuantity - oldQuantity;

                        ingredient.setAvailableQuantity(
                                        newQuantity);

                        if (quantityDifference != 0) {

                                IngredientMovement movement = IngredientMovement.builder()
                                                .movementType(
                                                                MovementType.ADJUSTMENT)
                                                .quantityChange(
                                                                quantityDifference)
                                                .price(
                                                                ingredient.getPrice())
                                                .reason(
                                                                "Stock adjustment")
                                                .ingredient(ingredient)
                                                .build();

                                ingredientMovementRepository.save(
                                                movement);
                        }
                }

                Ingredient savedIngredient = ingredientRepository.save(ingredient);

                return toResponse(savedIngredient);
        }

        // =========================
        // DELETE / ARCHIVE
        // =========================
        @Override
        @Transactional
        public void deleteIngredient(Long id) {

                Ingredient ingredient = ingredientRepository
                                .findById(id)
                                .orElseThrow(() -> new ResourceNotFoundException(
                                                "Ingredient not found: " + id));

                ingredient.setActive(false);

                ingredientRepository.save(ingredient);
        }

        // =========================
        // RESTORE
        // =========================
        @Override
        @Transactional
        public void restoreIngredient(Long id) {

                Ingredient ingredient = ingredientRepository
                                .findById(id)
                                .orElseThrow(() -> new ResourceNotFoundException(
                                                "Ingredient not found: " + id));

                ingredient.setActive(true);

                ingredientRepository.save(ingredient);
        }

        // =========================
        // STOCK STATUS
        // =========================
        private StockStatus calculateStockStatus(
                        Ingredient ingredient) {

                LocalDate expirationDate = ingredient.getExpirationDate();

                Double quantity = ingredient.getAvailableQuantity();

                Double minimumStock = ingredient.getMinimumStock();

                /*
                 * Expired has highest priority.
                 */
                if (expirationDate != null
                                && expirationDate.isBefore(
                                                LocalDate.now())) {

                        return StockStatus.EXPIRED;
                }

                /*
                 * No stock.
                 */
                if (quantity == null
                                || quantity <= 0) {

                        return StockStatus.OUT_OF_STOCK;
                }

                /*
                 * Low stock.
                 */
                if (minimumStock != null
                                && quantity <= minimumStock) {

                        return StockStatus.LOW_STOCK;
                }

                return StockStatus.IN_STOCK;
        }

        // =========================
        // RESPONSE MAPPING
        // =========================
        private IngredientResponse toResponse(
                        Ingredient ingredient) {

                return IngredientResponse.builder()
                                .id(ingredient.getId())
                                .name(ingredient.getName())
                                .category(
                                                ingredient.getCategory().getTitle())
                                .quantity(
                                                ingredient.getAvailableQuantity())
                                .price(
                                                ingredient.getPrice())
                                .minimumStock(
                                                ingredient.getMinimumStock())
                                .unit(
                                                ingredient.getUnit())
                                .expirationDate(
                                                ingredient.getExpirationDate())
                                .stockStatus(
                                                calculateStockStatus(ingredient))
                                .supplier(
                                                ingredient.getSupplier().getName())
                                .build();
        }
}
