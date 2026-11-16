package com.ordex.backend.common.repository.projection;

/**
 * Single-round-trip movement counters (see
 * {@code IngredientMovementRepository#findMovementStats()}).
 */
public interface MovementStatsProjection {

    long getTotalMovements();

    long getPurchases();

    long getUsage();

    long getWaste();

    long getAdjustments();
}
