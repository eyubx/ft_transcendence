
package com.ordex.backend.ingredients.service;

import java.time.LocalDate;

import com.ordex.backend.common.entity.Ingredient;
import com.ordex.backend.common.entity.IngredientCategory;
import com.ordex.backend.common.entity.Supplier;
import com.ordex.backend.common.enums.MovementType;
import com.ordex.backend.common.enums.StockStatus;
import com.ordex.backend.common.exception.ResourceNotFoundException;
import com.ordex.backend.common.repository.IngredientCategoryRepository;
import com.ordex.backend.common.repository.IngredientRepository;
import com.ordex.backend.common.repository.SupplierRepository;
import com.ordex.backend.ingredients.api.dto.CreateIngredientRequest;
import com.ordex.backend.ingredients.api.dto.IngredientResponse;
import com.ordex.backend.ingredients.api.dto.InventoryStatsResponse;
import com.ordex.backend.ingredients.api.dto.UpdateIngredientRequest;
import com.ordex.backend.stockmovement.service.IngredientMovementService;

import lombok.RequiredArgsConstructor;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
public class ingredientsServiceImpl implements ingredientsService {

    private final IngredientRepository ingredientRepository;
    private final SupplierRepository supplierRepository;
    private final IngredientCategoryRepository ingredientCategoryRepository;
    private final IngredientMovementService ingredientMovementService;

    // ============================================================
    // GET ACTIVE INGREDIENTS
    // Search + Status + Pagination
    // ============================================================

    @Override
    @Transactional(readOnly = true)
    public Page<IngredientResponse> getIngredients(
            Pageable pageable,
            String search,
            StockStatus status) {

        String normalizedSearch =
                search == null ? "" : search.trim();

        String normalizedStatus =
                status == null ? "" : status.name();

        return ingredientRepository
                .findActiveIngredients(
                        normalizedSearch,
                        normalizedStatus,
                        pageable)
                .map(this::toResponse);
    }

    // ============================================================
    // GET INGREDIENT
    // ============================================================

    @Override
    @Transactional(readOnly = true)
    public IngredientResponse getIngredient(Long id) {

        Ingredient ingredient = findIngredientById(id);

        return toResponse(ingredient);
    }

    // ============================================================
    // CREATE INGREDIENT
    // Initial quantity must be greater than zero.
    // Initial stock = PURCHASE movement.
    // ============================================================

    @Override
    @Transactional
    public IngredientResponse createIngredient(
            CreateIngredientRequest request) {

        validateInitialQuantity(request.getQuantity());

        IngredientCategory category =
                ingredientCategoryRepository
                        .findById(request.getCategoryId())
                        .orElseThrow(() -> new ResourceNotFoundException(
                                "Category not found: "
                                        + request.getCategoryId()));

        Supplier supplier =
                supplierRepository
                        .findById(request.getSupplierId())
                        .orElseThrow(() -> new ResourceNotFoundException(
                                "Supplier not found: "
                                        + request.getSupplierId()));

        Ingredient ingredient = Ingredient.builder()
                .name(request.getName().trim())
                .category(category)
                .supplier(supplier)
                .availableQuantity(0.0)
                .minimumStock(request.getMinimumStock())
                .price(request.getPrice())
                .unit(request.getUnit().trim())
                .expirationDate(request.getExpirationDate())
                .active(true)
                .build();

        Ingredient savedIngredient =
                ingredientRepository.save(ingredient);

        // The movement service updates availableQuantity
        // and records the initial PURCHASE.
        ingredientMovementService.createMovement(
                savedIngredient,
                MovementType.PURCHASE,
                request.getQuantity(),
                request.getPrice(),
                "Initial stock",
                null
        );

        return toResponse(savedIngredient);
    }

    // ============================================================
    // UPDATE INGREDIENT
    // Quantity change = ADJUSTMENT movement.
    // Other metadata changes do not create movements.
    // ============================================================

    @Override
    @Transactional
    public IngredientResponse updateIngredient(
            Long id,
            UpdateIngredientRequest request) {

        Ingredient ingredient = findIngredientById(id);

        if (!ingredient.getActive()) {
            throw new IllegalArgumentException(
                    "Archived ingredients cannot be updated. Restore the ingredient first."
            );
        }

        IngredientCategory category =
                ingredientCategoryRepository
                        .findById(request.getCategoryId())
                        .orElseThrow(() -> new ResourceNotFoundException(
                                "Category not found: "
                                        + request.getCategoryId()));

        Supplier supplier =
                supplierRepository
                        .findById(request.getSupplierId())
                        .orElseThrow(() -> new ResourceNotFoundException(
                                "Supplier not found: "
                                        + request.getSupplierId()));

        double oldQuantity =
                ingredient.getAvailableQuantity() != null
                        ? ingredient.getAvailableQuantity()
                        : 0.0;

        double newQuantity = request.getQuantity();

        validateUpdatedQuantity(newQuantity);

        // Update ingredient metadata.
        ingredient.setName(request.getName().trim());
        ingredient.setCategory(category);
        ingredient.setSupplier(supplier);
        ingredient.setMinimumStock(request.getMinimumStock());
        ingredient.setPrice(request.getPrice());
        ingredient.setUnit(request.getUnit().trim());

        Ingredient savedIngredient =
                ingredientRepository.save(ingredient);

        // Only create a movement when stock actually changes.
        double quantityDifference = newQuantity - oldQuantity;

        if (quantityDifference != 0) {

            ingredientMovementService.createMovement(
                    savedIngredient,
                    MovementType.ADJUSTMENT,
                    quantityDifference,
                    savedIngredient.getPrice(),
                    "Stock adjustment",
                    null
            );
        }

        return toResponse(savedIngredient);
    }

    // ============================================================
    // ARCHIVE INGREDIENT
    // Does not delete movement history.
    // ============================================================

    @Override
    @Transactional
    public void deleteIngredient(Long id) {

        Ingredient ingredient = findIngredientById(id);

        if (!ingredient.getActive()) {
            throw new IllegalArgumentException(
                    "Ingredient is already archived"
            );
        }

        ingredient.setActive(false);

        ingredientRepository.save(ingredient);
    }

    // ============================================================
    // RESTORE INGREDIENT
    // ============================================================

    @Override
    @Transactional
    public void restoreIngredient(Long id) {

        Ingredient ingredient = findIngredientById(id);

        if (ingredient.getActive()) {
            throw new IllegalArgumentException(
                    "Ingredient is already active"
            );
        }

        ingredient.setActive(true);

        ingredientRepository.save(ingredient);
    }

    // ============================================================
    // FIND INGREDIENT
    // ============================================================

    private Ingredient findIngredientById(Long id) {

        return ingredientRepository
                .findById(id)
                .orElseThrow(() -> new ResourceNotFoundException(
                        "Ingredient not found: " + id
                ));
    }

    // ============================================================
    // VALIDATE INITIAL QUANTITY
    // ============================================================

    private void validateInitialQuantity(Double quantity) {

        if (quantity == null
                || !Double.isFinite(quantity)
                || quantity <= 0) {

            throw new IllegalArgumentException(
                    "Initial stock quantity must be greater than zero"
            );
        }
    }

    // ============================================================
    // VALIDATE UPDATED QUANTITY
    // Zero is allowed for existing ingredients.
    // ============================================================

    private void validateUpdatedQuantity(Double quantity) {

        if (quantity == null
                || !Double.isFinite(quantity)
                || quantity < 0) {

            throw new IllegalArgumentException(
                    "Stock quantity must be zero or greater"
            );
        }
    }

    // ============================================================
    // STOCK STATUS
    // ============================================================

    private StockStatus calculateStockStatus(
            Ingredient ingredient) {

        LocalDate expirationDate =
                ingredient.getExpirationDate();

        Double quantity =
                ingredient.getAvailableQuantity();

        Double minimumStock =
                ingredient.getMinimumStock();

        // Expired has the highest priority.
        if (expirationDate != null
                && expirationDate.isBefore(LocalDate.now())) {

            return StockStatus.EXPIRED;
        }

        // No stock.
        if (quantity == null || quantity <= 0) {

            return StockStatus.OUT_OF_STOCK;
        }

        // Low stock.
        if (minimumStock != null
                && quantity <= minimumStock) {

            return StockStatus.LOW_STOCK;
        }

        return StockStatus.IN_STOCK;
    }

    // ============================================================
    // RESPONSE MAPPING
    // ============================================================

    private IngredientResponse toResponse(
            Ingredient ingredient) {

        return IngredientResponse.builder()
                .id(ingredient.getId())
                .name(ingredient.getName())
                .category(ingredient.getCategory().getTitle())
                .quantity(ingredient.getAvailableQuantity())
                .price(ingredient.getPrice())
                .minimumStock(ingredient.getMinimumStock())
                .unit(ingredient.getUnit())
                .expirationDate(ingredient.getExpirationDate())
                .stockStatus(calculateStockStatus(ingredient))
                .supplier(ingredient.getSupplier().getName())
                .build();
    }

    // ============================================================
    // INVENTORY STATISTICS
    // ============================================================

    @Override
    @Transactional(readOnly = true)
    public InventoryStatsResponse getInventoryStats() {

        long totalIngredients =
                ingredientRepository.countByActiveTrue();

        long lowStock =
                ingredientRepository.countActiveLowStock();

        long outOfStock =
                ingredientRepository.countActiveOutOfStock();

        long expired =
                ingredientRepository.countActiveExpired();

        return InventoryStatsResponse.builder()
                .totalIngredients(totalIngredients)
                .lowStock(lowStock)
                .outOfStock(outOfStock)
                .expired(expired)
                .build();
    }
}
