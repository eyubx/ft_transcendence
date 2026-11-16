package com.ordex.backend.cashier.dto;

import com.fasterxml.jackson.annotation.JsonFormat;
import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;

public record SessionBillResponse(
        long sessionId,
        RestaurantTableInfo restaurantTableInfo,
        @JsonFormat(pattern = "uuuu-MM-dd'T'HH:mm:ss") LocalDateTime startedAt,
        String waiterName,
//        String cashierName,
        List<OrdersInfoResponse> orders,
        BigDecimal paymentSubtotal,
        BigDecimal paymentTaxes
) {
}
 