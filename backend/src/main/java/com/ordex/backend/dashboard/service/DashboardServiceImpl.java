package com.ordex.backend.dashboard.service;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.List;

import lombok.RequiredArgsConstructor;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.ordex.backend.common.enums.OrderStatus;
import com.ordex.backend.common.repository.OrderRepository;
import com.ordex.backend.common.repository.projection.DailyOrderStatsProjection;
import com.ordex.backend.dashboard.api.dto.DashboardStatsResponse;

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

    private final OrderRepository orderRepository;

    @Override
    public DashboardStatsResponse getDashboardStats() {
        LocalDate today = LocalDate.now();
        LocalDateTime start = today.atStartOfDay();
        LocalDateTime end = today.plusDays(1).atStartOfDay();

        DailyOrderStatsProjection dailyOrders = orderRepository
                .summarizeDailyPaidOrders(OrderStatus.PAID, start, end);

        return DashboardStatsResponse.builder()
                .todaySales(dailyOrders == null || dailyOrders.getTotalSales() == null
                        ? ZERO
                        : dailyOrders.getTotalSales())
                .todayOrders(dailyOrders == null ? 0L : dailyOrders.getOrderCount())
                .activeOrders(orderRepository.countActiveOrders(ACTIVE_ORDER_STATUSES))
                .preparingOrders(orderRepository.countActiveOrders(List.of(OrderStatus.PREPARING)))
                .build();
    }
}
