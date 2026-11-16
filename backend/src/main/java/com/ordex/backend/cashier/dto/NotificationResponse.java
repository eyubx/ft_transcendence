package com.ordex.backend.cashier.dto;

import com.fasterxml.jackson.annotation.JsonFormat;
import java.time.LocalDateTime;

public record NotificationResponse(long id,
                                   String title,
                                   String type,
                                   @JsonFormat(pattern = "uuuu-MM-dd'T'HH:mm:ss") LocalDateTime createAt) {
}
