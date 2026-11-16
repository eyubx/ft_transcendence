package com.ordex.backend.common.repository.projection;

/**
 * Single-round-trip inventory counters (see
 * {@code IngredientRepository#findInventoryStats()}).
 */
public interface InventoryStatsProjection {

    long getTotalIngredients();

    long getLowStock();

    long getOutOfStock();

    long getExpired();
}
