package com.ordex.backend.ingredients.api.dto;

import java.time.LocalDate;

import lombok.Builder;
import lombok.Getter;

@Getter
@Builder
public class ExpiringIngredientResponse {

    private Long id;
    private String name;
    private LocalDate expirationDate;
    private long daysLeft;
}
