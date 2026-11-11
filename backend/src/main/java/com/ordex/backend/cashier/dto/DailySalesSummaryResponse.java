package com.ordex.backend.cashier.dto;

import org.springframework.data.domain.Page;

import java.math.BigDecimal;
import java.time.LocalDate;

public record DailySalesSummaryResponse(
        LocalDate date,
        BigDecimal totalSales,
        long totalOrders,
        long countTakeawayOrders,
        long countDineInOrders,
        BigDecimal totalTakeawaySales,
        BigDecimal totalDineInSales,
        Page<RecentOrdersResponse> recentOrdersList
) {
}
