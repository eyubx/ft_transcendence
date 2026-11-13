package com.ordex.backend.stockmovement.api.dto;

import lombok.Builder;
import lombok.Getter;

@Getter
@Builder
public class MovementStatsResponse {

    private long totalMovements;

    private long purchases;

    private long usage;

    private long waste;

    private long adjustments;
}
