package com.ordex.backend.dashboard.service;

import java.math.BigDecimal;
import java.math.RoundingMode;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.List;

import lombok.RequiredArgsConstructor;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.ordex.backend.common.enums.OrderStatus;
import com.ordex.backend.common.repository.IngredientRepository;
import com.ordex.backend.common.repository.OrderRepository;
import com.ordex.backend.common.repository.projection.DailyOrderStatsProjection;
import com.ordex.backend.common.repository.projection.IngredientHealthProjection;
import com.ordex.backend.dashboard.api.dto.DashboardStatsResponse;
import com.ordex.backend.dashboard.api.dto.HealthStats;

@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class DashboardServiceImpl implements DashboardService {

    private static final List<OrderStatus> ACTIVE_ORDER_STATUSES = List.of(
            OrderStatus.IDLE,
            OrderStatus.PREPARING,
            OrderStatus.PREPARED,
            OrderStatus.SERVED);

    private static final BigDecimal ZERO = BigDecimal.ZERO;
    private static final BigDecimal HUNDRED = BigDecimal.valueOf(100);
    private static final BigDecimal HALF = new BigDecimal("0.50");
    private static final BigDecimal QUARTER = new BigDecimal("0.25");

    private final OrderRepository orderRepository;
    private final IngredientRepository ingredientRepository;

    @Override
    public DashboardStatsResponse getDashboardStats() {
        LocalDate today = LocalDate.now();
        LocalDateTime start = today.atStartOfDay();
        LocalDateTime end = today.plusDays(1).atStartOfDay();

        DailyOrderStatsProjection dailyOrders = orderRepository
                .summarizeDailyPaidOrders(OrderStatus.PAID, start, end);

        return DashboardStatsResponse.builder()
                .healthStats(toHealthStats(ingredientRepository.findIngredientHealthStats()))
                .todaySales(dailyOrders == null || dailyOrders.getTotalSales() == null
                        ? ZERO
                        : dailyOrders.getTotalSales())
                .todayOrders(dailyOrders == null ? 0L : dailyOrders.getOrderCount())
                .activeOrders(orderRepository.countActiveOrders(ACTIVE_ORDER_STATUSES))
                .preparingOrders(orderRepository.countActiveOrders(List.of(OrderStatus.PREPARING)))
                .build();
    }

    private HealthStats toHealthStats(IngredientHealthProjection health) {
        if (health == null || health.getTotalIngredients() <= 0) {
            return HealthStats.builder()
                    .score(0)
                    .status("HEALTHY")
                    .totalIngredients(0)
                    .expired(0)
                    .expiringSoon(0)
                    .build();
        }

        long expiringSoon = health.getExpiringWithinMonth();

        BigDecimal risk = BigDecimal.valueOf(health.getExpired() + expiringSoon)
                .add(BigDecimal.valueOf(health.getExpiringWithinTwoMonths()).multiply(HALF))
                .add(BigDecimal.valueOf(health.getExpiringWithinThreeMonths()).multiply(QUARTER));

        int score = risk.multiply(HUNDRED)
                .divide(BigDecimal.valueOf(health.getTotalIngredients()), 0, RoundingMode.HALF_UP)
                .intValue();

        return HealthStats.builder()
                .score(score)
                .status(healthStatus(score))
                .totalIngredients(health.getTotalIngredients())
                .expired(health.getExpired())
                .expiringSoon(expiringSoon)
                .build();
    }

    private String healthStatus(int score) {
        if (score <= 0) {
            return "HEALTHY";
        }

        if (score <= 25) {
            return "MONITOR";
        }

        if (score <= 60) {
            return "AT_RISK";
        }

        return "CRITICAL";
    }
}
