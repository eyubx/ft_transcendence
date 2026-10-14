package com.ordex.backend.cashier.dto;

import org.springframework.data.domain.Page;

import java.math.BigDecimal;

public record ShiftSummaryResponse(
        long shift_id,
        BigDecimal totalSales,
        long totalOrders,
        Page<RecentOrdersResponse> recentOrdersList
) {
}
