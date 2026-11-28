package com.ordex.backend.ingredients.service;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.temporal.ChronoUnit;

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
import com.ordex.backend.ingredients.api.dto.ExpiringIngredientResponse;
import com.ordex.backend.ingredients.api.dto.ExpiringIngredientsResponse;
import com.ordex.backend.ingredients.api.dto.IngredientResponse;
import com.ordex.backend.ingredients.api.dto.InventoryStatsResponse;
import com.ordex.backend.ingredients.api.dto.UpdateIngredientRequest;
import com.ordex.backend.stockmovement.service.IngredientMovementService;

import lombok.RequiredArgsConstructor;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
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
    private final IngredientCategoryRepository categoryRepository;
    private final IngredientMovementService movementService;

    @Override
    public Page<IngredientResponse> getIngredients(Pageable pageable, String search, StockStatus status) {
        String query = search == null ? "" : search.trim();
        String stockStatus = status == null ? "" : status.name();

        return ingredientRepository
                .findActiveIngredients(query, stockStatus, pageable)
                .map(this::toResponse);
    }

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

    @Override
    public ExpiringIngredientsResponse getExpiringIngredients(int withinDays, int limit) {
        LocalDate today = LocalDate.now();

        Page<Ingredient> expiring = ingredientRepository.findExpiringSoon(
                today.plusDays(withinDays), PageRequest.of(0, limit));

        return ExpiringIngredientsResponse.builder()
                .items(expiring.getContent().stream()
                        .map(ingredient -> ExpiringIngredientResponse.builder()
                                .id(ingredient.getId())
                                .name(ingredient.getName())
                                .expirationDate(ingredient.getExpirationDate())
                                .daysLeft(ChronoUnit.DAYS.between(today, ingredient.getExpirationDate()))
                                .build())
                        .toList())
                .total(expiring.getTotalElements())
                .build();
    }

    @Override
    @Transactional
    public IngredientResponse createIngredient(CreateIngredientRequest request, Long actorId) {
        String name = request.getName().trim();

        if (ingredientRepository.existsByActiveTrueAndNameIgnoreCase(name)) {
            throw new ConflictException("An active ingredient named '" + name + "' already exists");
        }

        Ingredient ingredient = Ingredient.builder()
                .name(name)
                .category(findCategory(request.getCategoryId()))
                .supplier(findSupplier(request.getSupplierId()))
                .availableQuantity(ZERO)
                .minimumStock(request.getMinimumStock())
                .price(request.getPrice())
                .unit(request.getUnit())
                .expirationDate(request.getExpirationDate())
                .active(true)
                .build();

        Ingredient saved = ingredientRepository.save(ingredient);

        movementService.recordMovement(saved.getId(), MovementType.PURCHASE, request.getQuantity(), actorId);

        return toResponse(saved);
    }

    @Override
    @Transactional
    public IngredientResponse updateIngredient(Long id, UpdateIngredientRequest request, Long actorId) {
        Ingredient ingredient = findIngredient(id);

        if (!Boolean.TRUE.equals(ingredient.getActive())) {
            throw new ConflictException("Archived ingredients cannot be updated");
        }

        String name = request.getName().trim();

        if (ingredientRepository.existsByActiveTrueAndNameIgnoreCaseAndIdNot(name, id)) {
            throw new ConflictException("An active ingredient named '" + name + "' already exists");
        }

        BigDecimal previousQuantity = ingredient.getAvailableQuantity() == null
                ? ZERO
                : ingredient.getAvailableQuantity();

        ingredient.setName(name);
        ingredient.setCategory(findCategory(request.getCategoryId()));
        ingredient.setSupplier(findSupplier(request.getSupplierId()));
        ingredient.setMinimumStock(request.getMinimumStock());
        ingredient.setPrice(request.getPrice());
        ingredient.setUnit(request.getUnit());

        if (request.getExpirationDate() != null) {
            ingredient.setExpirationDate(request.getExpirationDate());
        }

        Ingredient saved = ingredientRepository.save(ingredient);
        BigDecimal difference = request.getQuantity().subtract(previousQuantity);

        if (difference.signum() != 0) {
            movementService.recordMovement(saved.getId(), MovementType.ADJUSTMENT, difference, actorId);
        }

        return toResponse(saved);
    }

    @Override
    @Transactional
    public void deleteIngredient(Long id) {
        Ingredient ingredient = findIngredient(id);

        if (!Boolean.TRUE.equals(ingredient.getActive())) {
            throw new ConflictException("Ingredient is already archived");
        }

        ingredient.setActive(false);
        ingredientRepository.save(ingredient);
    }

    private Ingredient findIngredient(Long id) {
        return ingredientRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Ingredient not found: " + id));
    }

    private IngredientCategory findCategory(Long id) {
        return categoryRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Category not found: " + id));
    }

    private Supplier findSupplier(Long id) {
        return supplierRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Supplier not found: " + id));
    }

    private StockStatus stockStatusOf(Ingredient ingredient) {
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
                .stockStatus(stockStatusOf(ingredient))
                .supplier(ingredient.getSupplier().getName())
                .build();
    }

    private BigDecimal plain(BigDecimal value) {
        return value == null ? null : new BigDecimal(value.stripTrailingZeros().toPlainString());
    }
}
