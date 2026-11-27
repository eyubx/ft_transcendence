package com.ordex.backend.kitchen.api.dto;

import java.util.List;


public record ItemDto(
    Long id,
    String name,
    Long quantity,
    String note,
    List<String> supplements
) {}