package com.ordex.backend.ingredients.service;

import java.math.BigDecimal;
import java.time.LocalDate;

import com.ordex.backend.common.entity.Ingredient;
import com.ordex.backend.common.entity.IngredientCategory;
import com.ordex.backend.common.entity.Supplier;
import com.ordex.backend.common.enums.MovementType;
import com.ordex.backend.common.enums.StockStatus;
import com.ordex.backend.common.exception.ConflictException;
import com.ordex.backend.common.exception.ResourceNotFoundException;
import com.ordex.backend.common.repository.IngredientCategoryRepository;
import com.ordex.backend.common.repository.IngredientRepository;
import com.ordex.backend.common.repository.SupplierRepository;
import com.ordex.backend.common.repository.projection.InventoryStatsProjection;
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
@Transactional(readOnly = true)
public class IngredientServiceImpl implements IngredientService {

    private static final BigDecimal ZERO = BigDecimal.ZERO;

    private final IngredientRepository ingredientRepository;
    private final SupplierRepository supplierRepository;
    private final IngredientCategoryRepository ingredientCategoryRepository;
    private final IngredientMovementService ingredientMovementService;

    // ============================================================
    // GET ACTIVE INGREDIENTS
    // Search + Status + Pagination
    // ============================================================

    @Override
    public Page<IngredientResponse> getIngredients(
            Pageable pageable,
            String search,
            StockStatus status) {

        String normalizedSearch = search == null ? "" : search.trim();
        String normalizedStatus = status == null ? "" : status.name();

        return ingredientRepository
                .findActiveIngredients(normalizedSearch, normalizedStatus, pageable)
                .map(this::toResponse);
    }

    // ============================================================
    // GET INGREDIENT
    // ============================================================

    @Override
    public IngredientResponse getIngredient(Long id) {

        return toResponse(findIngredientById(id));
    }

    // ============================================================
    // CREATE INGREDIENT
    // Initial quantity > 0, recorded as the first PURCHASE movement.
    // ============================================================

    @Override
    @Transactional
    public IngredientResponse createIngredient(CreateIngredientRequest request, Long actorId) {

        requirePositiveStock(request.getQuantity(), "Initial stock quantity must be greater than zero");

        String name = request.getName().trim();

        if (ingredientRepository.existsByActiveTrueAndNameIgnoreCase(name)) {
            throw new ConflictException("An active ingredient named '" + name + "' already exists");
        }

        IngredientCategory category = findCategory(request.getCategoryId());
        Supplier supplier = findSupplier(request.getSupplierId());

        Ingredient ingredient = Ingredient.builder()
                .name(name)
                .category(category)
                .supplier(supplier)
                .availableQuantity(ZERO)
                .minimumStock(request.getMinimumStock())
                .price(request.getPrice())
                .unit(request.getUnit())
                .expirationDate(request.getExpirationDate())
                .active(true)
                .build();

        Ingredient savedIngredient = ingredientRepository.save(ingredient);

        // The movement service owns the quantity and records the audit trail.
        ingredientMovementService.createMovement(
                savedIngredient,
                MovementType.PURCHASE,
                request.getQuantity(),
                request.getPrice(),
                "Initial stock",
                null,
                actorId);

        return toResponse(savedIngredient);
    }

    // ============================================================
    // UPDATE INGREDIENT
    // A quantity change becomes an ADJUSTMENT movement; metadata edits do not.
    // ============================================================

    @Override
    @Transactional
    public IngredientResponse updateIngredient(Long id, UpdateIngredientRequest request, Long actorId) {

        Ingredient ingredient = findIngredientById(id);

        if (!Boolean.TRUE.equals(ingredient.getActive())) {
            throw new ConflictException(
                    "Archived ingredients cannot be updated. Restore the ingredient first.");
        }

        requireNonNegativeStock(request.getQuantity(), "Stock quantity must be zero or greater");

        String name = request.getName().trim();

        if (ingredientRepository.existsByActiveTrueAndNameIgnoreCaseAndIdNot(name, id)) {
            throw new ConflictException("An active ingredient named '" + name + "' already exists");
        }

        IngredientCategory category = findCategory(request.getCategoryId());
        Supplier supplier = findSupplier(request.getSupplierId());

        BigDecimal previousQuantity = nullSafe(ingredient.getAvailableQuantity());

        ingredient.setName(name);
        ingredient.setCategory(category);
        ingredient.setSupplier(supplier);
        ingredient.setMinimumStock(request.getMinimumStock());
        ingredient.setPrice(request.getPrice());
        ingredient.setUnit(request.getUnit());

        if (request.getExpirationDate() != null) {
            ingredient.setExpirationDate(request.getExpirationDate());
        }

        Ingredient savedIngredient = ingredientRepository.save(ingredient);

        BigDecimal difference = request.getQuantity().subtract(previousQuantity);

        if (difference.signum() != 0) {
            ingredientMovementService.createMovement(
                    savedIngredient,
                    MovementType.ADJUSTMENT,
                    difference,
                    savedIngredient.getPrice(),
                    "Stock adjustment",
                    null,
                    actorId);
        }

        return toResponse(savedIngredient);
    }

    // ============================================================
    // ARCHIVE / RESTORE
    // Soft delete: movement history is preserved.
    // ============================================================

    @Override
    @Transactional
    public void deleteIngredient(Long id) {

        Ingredient ingredient = findIngredientById(id);

        if (!Boolean.TRUE.equals(ingredient.getActive())) {
            throw new ConflictException("Ingredient is already archived");
        }

        ingredient.setActive(false);
        ingredientRepository.save(ingredient);
    }

    @Override
    @Transactional
    public void restoreIngredient(Long id) {

        Ingredient ingredient = findIngredientById(id);

        if (Boolean.TRUE.equals(ingredient.getActive())) {
            throw new ConflictException("Ingredient is already active");
        }

        ingredient.setActive(true);
        ingredientRepository.save(ingredient);
    }

    // ============================================================
    // INVENTORY STATISTICS
    // ============================================================

    @Override
    public InventoryStatsResponse getInventoryStats() {

        InventoryStatsProjection stats = ingredientRepository.findInventoryStats();

        return InventoryStatsResponse.builder()
                .totalIngredients(stats.getTotalIngredients())
                .lowStock(stats.getLowStock())
                .outOfStock(stats.getOutOfStock())
                .expired(stats.getExpired())
                .build();
    }

    // ============================================================
    // LOOKUPS / VALIDATION
    // ============================================================

    private Ingredient findIngredientById(Long id) {

        return ingredientRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Ingredient not found: " + id));
    }

    private IngredientCategory findCategory(Long categoryId) {

        return ingredientCategoryRepository.findById(categoryId)
                .orElseThrow(() -> new ResourceNotFoundException("Category not found: " + categoryId));
    }

    private Supplier findSupplier(Long supplierId) {

        return supplierRepository.findById(supplierId)
                .orElseThrow(() -> new ResourceNotFoundException("Supplier not found: " + supplierId));
    }

    private void requirePositiveStock(BigDecimal quantity, String message) {

        if (quantity == null || quantity.signum() <= 0) {
            throw new IllegalArgumentException(message);
        }
    }

    private void requireNonNegativeStock(BigDecimal quantity, String message) {

        if (quantity == null || quantity.signum() < 0) {
            throw new IllegalArgumentException(message);
        }
    }

    private BigDecimal nullSafe(BigDecimal value) {

        return value == null ? ZERO : value;
    }

    /**
     * numeric columns come back as 20.000; the UI expects a plain 20.
     * toPlainString avoids the 2E+1 that stripTrailingZeros would produce.
     */
    private BigDecimal plain(BigDecimal value) {

        return value == null ? null : new BigDecimal(value.stripTrailingZeros().toPlainString());
    }

    // ============================================================
    // STOCK STATUS
    // ============================================================

    private StockStatus calculateStockStatus(Ingredient ingredient) {

        LocalDate expirationDate = ingredient.getExpirationDate();
        BigDecimal quantity = ingredient.getAvailableQuantity();
        BigDecimal minimumStock = ingredient.getMinimumStock();

        if (expirationDate != null && expirationDate.isBefore(LocalDate.now())) {
            return StockStatus.EXPIRED;
        }

        if (quantity == null || quantity.signum() <= 0) {
            return StockStatus.OUT_OF_STOCK;
        }

        if (minimumStock != null && quantity.compareTo(minimumStock) <= 0) {
            return StockStatus.LOW_STOCK;
        }

        return StockStatus.IN_STOCK;
    }

    // ============================================================
    // RESPONSE MAPPING
    // ============================================================

    private IngredientResponse toResponse(Ingredient ingredient) {

        return IngredientResponse.builder()
                .id(ingredient.getId())
                .name(ingredient.getName())
                .category(ingredient.getCategory().getTitle())
                .quantity(plain(ingredient.getAvailableQuantity()))
                .price(plain(ingredient.getPrice()))
                .minimumStock(plain(ingredient.getMinimumStock()))
                .unit(ingredient.getUnit())
                .expirationDate(ingredient.getExpirationDate())
                .stockStatus(calculateStockStatus(ingredient))
                .supplier(ingredient.getSupplier().getName())
                .build();
    }
}
