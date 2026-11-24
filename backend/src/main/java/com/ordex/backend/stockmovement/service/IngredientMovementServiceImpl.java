package com.ordex.backend.stockmovement.service;

import java.math.BigDecimal;
import java.math.RoundingMode;

import com.ordex.backend.common.entity.Ingredient;
import com.ordex.backend.common.entity.IngredientMovement;
import com.ordex.backend.common.entity.User;
import com.ordex.backend.common.enums.MovementType;
import com.ordex.backend.common.exception.ResourceNotFoundException;
import com.ordex.backend.common.repository.IngredientMovementRepository;
import com.ordex.backend.common.repository.IngredientRepository;
import com.ordex.backend.common.repository.UserRepository;
import com.ordex.backend.common.repository.projection.MovementStatsProjection;
import com.ordex.backend.stockmovement.api.dto.IngredientMovementResponse;
import com.ordex.backend.stockmovement.api.dto.MovementStatsResponse;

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

    private final IngredientMovementRepository movementRepository;
    private final IngredientRepository ingredientRepository;
    private final UserRepository userRepository;

    @Override
    public Page<IngredientMovementResponse> getMovements(
            Pageable pageable,
            String search,
            MovementType movementType) {

        String query = search == null ? "" : search.trim();

        return movementRepository
                .findMovements(query, movementType, pageable)
                .map(this::toResponse);
    }

    @Override
    public MovementStatsResponse getMovementStats() {
        MovementStatsProjection stats = movementRepository.findMovementStats();

        return MovementStatsResponse.builder()
                .totalMovements(stats.getTotalMovements())
                .purchases(stats.getPurchases())
                .usage(stats.getUsage())
                .waste(stats.getWaste())
                .adjustments(stats.getAdjustments())
                .build();
    }

    @Override
    @Transactional
    public IngredientMovementResponse recordMovement(
            Long ingredientId,
            MovementType movementType,
            BigDecimal quantity,
            Long actorId) {

        if (movementType == null) {
            throw new IllegalArgumentException("Movement type is required");
        }

        if (quantity == null || quantity.signum() == 0) {
            throw new IllegalArgumentException("Movement quantity must be a non-zero value");
        }

        if (movementType == MovementType.PURCHASE && quantity.signum() < 0) {
            throw new IllegalArgumentException("Purchase quantity must be positive");
        }

        if ((movementType == MovementType.USAGE || movementType == MovementType.WASTE)
                && quantity.signum() < 0) {
            throw new IllegalArgumentException("Usage and waste quantities must be greater than zero");
        }

        BigDecimal change = movementType == MovementType.USAGE || movementType == MovementType.WASTE
                ? quantity.negate()
                : quantity;

        return toResponse(applyMovement(ingredientId, movementType, change, actorId));
    }

    private IngredientMovement applyMovement(
            Long ingredientId,
            MovementType movementType,
            BigDecimal quantityChange,
            Long actorId) {

        Ingredient ingredient = ingredientRepository.findByIdForUpdate(ingredientId)
                .orElseThrow(() -> new ResourceNotFoundException("Ingredient not found: " + ingredientId));

        if (!Boolean.TRUE.equals(ingredient.getActive())) {
            throw new IllegalArgumentException("Cannot record movements for an archived ingredient");
        }

        BigDecimal currentQuantity = ingredient.getAvailableQuantity() == null
                ? ZERO
                : ingredient.getAvailableQuantity();

        BigDecimal newQuantity = currentQuantity.add(quantityChange);

        if (newQuantity.signum() < 0) {
            throw new IllegalArgumentException("Insufficient stock for ingredient: " + ingredient.getName());
        }

        IngredientMovement movement = IngredientMovement.builder()
                .ingredient(ingredient)
                .movementType(movementType)
                .quantityChange(quantityChange)
                .price(movementPrice(ingredient, quantityChange))
                .createdBy(actor(actorId))
                .build();

        ingredient.setAvailableQuantity(newQuantity);
        ingredientRepository.save(ingredient);

        return movementRepository.save(movement);
    }

    private BigDecimal movementPrice(Ingredient ingredient, BigDecimal quantityChange) {
        BigDecimal unitPrice = ingredient.getPrice();

        return unitPrice == null
                ? null
                : unitPrice.multiply(quantityChange.abs()).setScale(2, RoundingMode.HALF_UP);
    }

    private User actor(Long actorId) {
        return actorId == null ? null : userRepository.getReferenceById(actorId);
    }

    private IngredientMovementResponse toResponse(IngredientMovement movement) {
        User createdBy = movement.getCreatedBy();

        return IngredientMovementResponse.builder()
                .id(movement.getId())
                .ingredientId(movement.getIngredient().getId())
                .ingredientName(movement.getIngredient().getName())
                .movementType(movement.getMovementType())
                .quantityChange(plain(movement.getQuantityChange()))
                .price(plain(movement.getPrice()))
                .createdById(createdBy == null ? null : createdBy.getId())
                .createdByUsername(createdBy == null ? null : createdBy.getUsername())
                .createdAt(movement.getCreatedAt())
                .build();
    }

    private BigDecimal plain(BigDecimal value) {
        return value == null ? null : new BigDecimal(value.stripTrailingZeros().toPlainString());
    }
}
