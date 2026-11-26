package com.ordex.backend.dashboard.api.dto;

import lombok.Builder;
import lombok.Getter;

@Getter
@Builder
public class HealthStats {

    private int score;
    private String status;
    private long totalIngredients;
    private long expired;
    private long expiringSoon;
}
