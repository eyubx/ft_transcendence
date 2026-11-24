package com.ordex.backend.common.repository.projection;

public interface MovementStatsProjection {

    long getTotalMovements();

    long getPurchases();

    long getUsage();

    long getWaste();

    long getAdjustments();
}
