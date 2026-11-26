package com.ordex.backend.dashboard.api.dto;

import java.math.BigDecimal;

import lombok.Builder;
import lombok.Getter;

@Getter
@Builder
public class DashboardStatsResponse {

    private HealthStats healthStats;
    private BigDecimal todaySales;
    private long todayOrders;
    private long activeOrders;
    private long preparingOrders;
}
