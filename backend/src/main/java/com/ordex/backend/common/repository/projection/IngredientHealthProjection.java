package com.ordex.backend.common.repository.projection;

public interface IngredientHealthProjection {

    long getTotalIngredients();

    long getExpired();

    long getExpiringWithinMonth();

    long getExpiringWithinTwoMonths();

    long getExpiringWithinThreeMonths();
}
