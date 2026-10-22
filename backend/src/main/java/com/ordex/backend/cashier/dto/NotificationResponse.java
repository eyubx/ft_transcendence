package com.ordex.backend.cashier.dto;

import java.time.LocalDateTime;

public record NotificationResponse(long id,
                                   String title,
                                   String type,
                                   LocalDateTime createAt) {
}
