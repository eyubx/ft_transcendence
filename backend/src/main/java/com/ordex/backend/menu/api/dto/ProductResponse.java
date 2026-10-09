package com.ordex.backend.menu.api.dto;

public record ProductResponse(
    Long id,
    String title,
    String description,
    Double price,
    String image
) {}