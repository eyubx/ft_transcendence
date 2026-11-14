
package com.ordex.backend.stockmovement.service;

import com.ordex.backend.common.entity.Ingredient;
import com.ordex.backend.common.entity.IngredientMovement;
import com.ordex.backend.common.entity.Order;
import com.ordex.backend.common.enums.MovementType;
import com.ordex.backend.common.exception.ResourceNotFoundException;
import com.ordex.backend.common.repository.IngredientMovementRepository;
import com.ordex.backend.common.repository.IngredientRepository;
import com.ordex.backend.stockmovement.api.dto.IngredientMovementResponse;
import com.ordex.backend.stockmovement.api.dto.MovementStatsResponse;

import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class IngredientMovementServiceImpl
        implements IngredientMovementService {

    private final IngredientMovementRepository ingredientMovementRepository;
    private final IngredientRepository ingredientRepository;

    // ============================================================
    // GET MOVEMENTS
    // Search + Type + Pagination
    // ============================================================

    @Override
    public Page<IngredientMovementResponse> getMovements(
            Pageable pageable,
            String search,
            MovementType movementType) {

        String normalizedSearch =
                search == null ? "" : search.trim();

        return ingredientMovementRepository
                .findMovements(normalizedSearch, movementType, pageable)
                .map(this::toResponse);
    }

    // ============================================================
    // MOVEMENT STATISTICS
    // ============================================================

    @Override
    public MovementStatsResponse getMovementStats() {

        long totalMovements =
                ingredientMovementRepository.count();

        long purchases =
                ingredientMovementRepository
                        .countByMovementType(MovementType.PURCHASE);

        long usage =
                ingredientMovementRepository
                        .countByMovementType(MovementType.USAGE);

        long waste =
                ingredientMovementRepository
                        .countByMovementType(MovementType.WASTE);

        long adjustments =
                ingredientMovementRepository
                        .countByMovementType(MovementType.ADJUSTMENT);

        return MovementStatsResponse.builder()
                .totalMovements(totalMovements)
                .purchases(purchases)
                .usage(usage)
                .waste(waste)
                .adjustments(adjustments)
                .build();
    }

    // ============================================================
    // GET MOVEMENTS BY INGREDIENT
    // ============================================================

    @Override
    public List<IngredientMovementResponse> getMovementsByIngredient(
            Long ingredientId
    ) {

        return ingredientMovementRepository
                .findByIngredientIdOrderByCreatedAtDesc(ingredientId)
                .stream()
                .map(this::toResponse)
                .toList();
    }

    // ============================================================
    // CREATE MOVEMENT + UPDATE STOCK
    // ============================================================

    @Override
    @Transactional
    public void createMovement(
            Ingredient ingredient,
            MovementType movementType,
            Double quantityChange,
            Double price,
            String reason,
            Order order
    ) {

        if (ingredient == null || ingredient.getId() == null) {
            throw new IllegalArgumentException(
                    "A persisted ingredient is required"
            );
        }

        if (movementType == null) {
            throw new IllegalArgumentException(
                    "Movement type is required"
            );
        }

        if (quantityChange == null || !Double.isFinite(quantityChange)
                || quantityChange == 0) {
            throw new IllegalArgumentException(
                    "Movement quantity must be a finite, non-zero value"
            );
        }

        // Validate movement direction
        if (movementType == MovementType.PURCHASE && quantityChange < 0) {
            throw new IllegalArgumentException(
                    "Purchase quantity must be positive"
            );
        }

        if ((movementType == MovementType.USAGE
                || movementType == MovementType.WASTE)
                && quantityChange > 0) {
            throw new IllegalArgumentException(
                    "Usage and waste quantities must be negative"
            );
        }

        // Reload ingredient to use the current database quantity
        Ingredient managedIngredient = ingredientRepository
                .findById(ingredient.getId())
                .orElseThrow(() -> new ResourceNotFoundException(
                        "Ingredient not found: " + ingredient.getId()
                ));

        double currentQuantity =
                managedIngredient.getAvailableQuantity() != null
                        ? managedIngredient.getAvailableQuantity()
                        : 0.0;

        double newQuantity = currentQuantity + quantityChange;

        if (newQuantity < 0) {
            throw new IllegalArgumentException(
                    "Insufficient stock for ingredient: "
                            + managedIngredient.getName()
            );
        }

        // Update stock quantity
        managedIngredient.setAvailableQuantity(newQuantity);

        // Create movement record
        IngredientMovement movement = IngredientMovement.builder()
                .ingredient(managedIngredient)
                .movementType(movementType)
                .quantityChange(quantityChange)
                .price(price)
                .reason(reason)
                .order(order)
                .build();

        ingredientRepository.save(managedIngredient);
        ingredientMovementRepository.save(movement);
    }

    // ============================================================
    // RESPONSE MAPPING
    // ============================================================

    private IngredientMovementResponse toResponse(
            IngredientMovement movement
    ) {

        Long orderId = null;

        if (movement.getOrder() != null) {
            orderId = movement.getOrder().getId();
        }

        return IngredientMovementResponse.builder()
                .id(movement.getId())
                .ingredientId(movement.getIngredient().getId())
                .ingredientName(movement.getIngredient().getName())
                .movementType(movement.getMovementType())
                .quantityChange(movement.getQuantityChange())
                .price(movement.getPrice())
                .reason(movement.getReason())
                .orderId(orderId)
                .createdAt(movement.getCreatedAt())
                .build();
    }
}
