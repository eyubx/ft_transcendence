package com.ordex.backend.cashier.dto;

public record RestaurantTableInfo(long id,

                                  String name,

                                  Boolean status,

                                  Boolean needAttention) {
}
