package com.ordex.backend.cashier.dto;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;

public record SessionBillResponse(
        long sessionId,
        RestaurantTableInfo restaurantTableInfo,
        LocalDateTime startedAt,
        String waiterName,
//        String cashierName,
        List<OrdersInfoResponse> orders,
        BigDecimal paymentSubtotal,
        BigDecimal paymentTaxes
) {
}
 