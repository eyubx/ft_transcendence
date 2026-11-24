package com.ordex.backend.common.repository.projection;

public interface InventoryStatsProjection {

    long getTotalIngredients();

    long getLowStock();

    long getOutOfStock();

    long getExpired();
}
