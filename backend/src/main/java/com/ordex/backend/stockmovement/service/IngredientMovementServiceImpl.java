package com.ordex.backend.stockmovement.service;

import java.math.BigDecimal;
import java.util.List;

import com.ordex.backend.common.entity.Ingredient;
import com.ordex.backend.common.entity.IngredientMovement;
import com.ordex.backend.common.entity.Order;
import com.ordex.backend.common.enums.MovementType;
import com.ordex.backend.common.exception.ResourceNotFoundException;
import com.ordex.backend.common.repository.IngredientMovementRepository;
import com.ordex.backend.common.repository.IngredientRepository;
import com.ordex.backend.common.repository.UserRepository;
import com.ordex.backend.common.repository.projection.MovementStatsProjection;
import com.ordex.backend.common.security.CurrentUser;
import com.ordex.backend.stockmovement.api.dto.IngredientMovementResponse;
import com.ordex.backend.stockmovement.api.dto.MovementStatsResponse;
import com.ordex.backend.stockmovement.api.dto.RecordMovementRequest;

import lombok.RequiredArgsConstructor;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class IngredientMovementServiceImpl implements IngredientMovementService {

    private static final BigDecimal ZERO = BigDecimal.ZERO;

    private final IngredientMovementRepository ingredientMovementRepository;
    private final IngredientRepository ingredientRepository;
    private final UserRepository userRepository;
    private final CurrentUser currentUser;

    // ============================================================
    // GET MOVEMENTS
    // Search + Type + Pagination
    // ============================================================

    @Override
    public Page<IngredientMovementResponse> getMovements(
            Pageable pageable,
            String search,
            MovementType movementType) {

        String normalizedSearch = search == null ? "" : search.trim();

        return ingredientMovementRepository
                .findMovements(normalizedSearch, movementType, pageable)
                .map(this::toResponse);
    }

    // ============================================================
    // MOVEMENT STATISTICS
    // ============================================================

    @Override
    public MovementStatsResponse getMovementStats() {

        MovementStatsProjection stats = ingredientMovementRepository.findMovementStats();

        return MovementStatsResponse.builder()
                .totalMovements(stats.getTotalMovements())
                .purchases(stats.getPurchases())
                .usage(stats.getUsage())
                .waste(stats.getWaste())
                .adjustments(stats.getAdjustments())
                .build();
    }

    // ============================================================
    // GET MOVEMENTS BY INGREDIENT
    // ============================================================

    @Override
    public List<IngredientMovementResponse> getMovementsByIngredient(Long ingredientId) {

        return ingredientMovementRepository
                .findByIngredientIdOrderByCreatedAtDesc(ingredientId)
                .stream()
                .map(this::toResponse)
                .toList();
    }

    // ============================================================
    // RECORD A MOVEMENT (public use case)
    // ============================================================

    @Override
    @Transactional
    public IngredientMovementResponse recordMovement(
            Long ingredientId,
            RecordMovementRequest request) {

        Ingredient ingredient = ingredientRepository.findById(ingredientId)
                .orElseThrow(() -> new ResourceNotFoundException(
                        "Ingredient not found: " + ingredientId));

        if (!Boolean.TRUE.equals(ingredient.getActive())) {
            throw new IllegalArgumentException(
                    "Cannot record movements for an archived ingredient");
        }

        MovementType type = request.getMovementType();

        if (type == MovementType.PURCHASE) {
            throw new IllegalArgumentException(
                    "Purchases are recorded by creating or restocking an ingredient");
        }

        BigDecimal quantity = request.getQuantity();

        BigDecimal change = (type == MovementType.USAGE || type == MovementType.WASTE)
                ? quantity.negate()
                : quantity;

        String reason = request.getReason() == null || request.getReason().isBlank()
                ? type.name().charAt(0) + type.name().substring(1).toLowerCase()
                : request.getReason().trim();

        IngredientMovement movement = persistMovement(
                ingredient,
                type,
                change,
                request.getPrice(),
                reason,
                null);

        return toResponse(movement);
    }

    // ============================================================
    // CREATE MOVEMENT + UPDATE STOCK
    // ============================================================

    @Override
    @Transactional
    public void createMovement(
            Ingredient ingredient,
            MovementType movementType,
            BigDecimal quantityChange,
            BigDecimal price,
            String reason,
            Order order) {

        persistMovement(ingredient, movementType, quantityChange, price, reason, order);
    }

    /**
     * Single write path for stock: validates the direction, locks the row,
     * applies the delta and stores the audit record.
     */
    private IngredientMovement persistMovement(
            Ingredient ingredient,
            MovementType movementType,
            BigDecimal quantityChange,
            BigDecimal price,
            String reason,
            Order order) {

        if (ingredient == null || ingredient.getId() == null) {
            throw new IllegalArgumentException("A persisted ingredient is required");
        }

        if (movementType == null) {
            throw new IllegalArgumentException("Movement type is required");
        }

        if (quantityChange == null || quantityChange.signum() == 0) {
            throw new IllegalArgumentException("Movement quantity must be a non-zero value");
        }

        if (movementType == MovementType.PURCHASE && quantityChange.signum() < 0) {
            throw new IllegalArgumentException("Purchase quantity must be positive");
        }

        if ((movementType == MovementType.USAGE || movementType == MovementType.WASTE)
                && quantityChange.signum() > 0) {
            throw new IllegalArgumentException(
                    "Usage and waste quantities must be negative");
        }

        // SELECT ... FOR UPDATE: serialises concurrent stock changes on the
        // same row so two movements cannot compute the same new quantity.
        Ingredient managedIngredient = ingredientRepository
                .findByIdForUpdate(ingredient.getId())
                .orElseThrow(() -> new ResourceNotFoundException(
                        "Ingredient not found: " + ingredient.getId()));

        BigDecimal currentQuantity = managedIngredient.getAvailableQuantity() == null
                ? ZERO
                : managedIngredient.getAvailableQuantity();

        BigDecimal newQuantity = currentQuantity.add(quantityChange);

        if (newQuantity.signum() < 0) {
            throw new IllegalArgumentException(
                    "Insufficient stock for ingredient: " + managedIngredient.getName());
        }

        managedIngredient.setAvailableQuantity(newQuantity);

        IngredientMovement movement = IngredientMovement.builder()
                .ingredient(managedIngredient)
                .movementType(movementType)
                .quantityChange(quantityChange)
                .price(price)
                .reason(reason)
                .order(order)
                .createdBy(actor())
                .build();

        ingredientRepository.save(managedIngredient);
        return ingredientMovementRepository.save(movement);
    }

    /**
     * The authenticated caller, as a lazy reference so no extra SELECT is
     * issued just to store the foreign key.
     */
    private com.ordex.backend.common.entity.User actor() {

        return currentUser.id()
                .map(userRepository::getReferenceById)
                .orElse(null);
    }

    // ============================================================
    // RESPONSE MAPPING
    // ============================================================

    /** numeric columns come back as -3.000; keep the API values plain. */
    private BigDecimal plain(BigDecimal value) {

        return value == null ? null : new BigDecimal(value.stripTrailingZeros().toPlainString());
    }

    private IngredientMovementResponse toResponse(IngredientMovement movement) {

        Long orderId = movement.getOrder() != null ? movement.getOrder().getId() : null;

        return IngredientMovementResponse.builder()
                .id(movement.getId())
                .ingredientId(movement.getIngredient().getId())
                .ingredientName(movement.getIngredient().getName())
                .movementType(movement.getMovementType())
                .quantityChange(plain(movement.getQuantityChange()))
                .price(plain(movement.getPrice()))
                .reason(movement.getReason())
                .orderId(orderId)
                .createdById(movement.getCreatedBy() != null ? movement.getCreatedBy().getId() : null)
                .createdByUsername(movement.getCreatedBy() != null
                        ? movement.getCreatedBy().getUsername()
                        : null)
                .createdAt(movement.getCreatedAt())
                .build();
    }
}
