package com.ordex.backend.cashier.dto;

public record TableInfo(long id,

                        String name,

                        Boolean status,

                        Boolean needAttention) {
}
