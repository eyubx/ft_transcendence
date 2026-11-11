package com.ordex.backend.cashier.service;

import com.ordex.backend.cashier.dto.RecentOrdersResponse;
import com.ordex.backend.cashier.dto.DailySalesSummaryResponse;
import com.ordex.backend.cashier.interfaces.OrderSalesTotals;
import com.ordex.backend.common.entity.Order;
import com.ordex.backend.common.enums.OrderStatus;
import com.ordex.backend.common.enums.OrderType;
import com.ordex.backend.common.exception.ApiException;
import com.ordex.backend.common.repository.OrderRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Isolation;
import org.springframework.transaction.annotation.Transactional;
import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.EnumMap;
import java.util.Map;

@Service
@RequiredArgsConstructor
public class DailySalesReportService {


    private final OrderRepository orderRepository;

    @Transactional(readOnly = true, isolation = Isolation.REPEATABLE_READ)
    public Page<RecentOrdersResponse> getRecentOrders(long cashierId, int page, int size )
    {
        if (page == Integer.MAX_VALUE || page < 0 || size < 1 || size > 20) {
            throw new ApiException(HttpStatus.BAD_REQUEST, "INVALID_PAGE_SIZE");
        }

        long offset = (long) page * size;

        if (offset > Integer.MAX_VALUE) {
            throw new ApiException(
                    HttpStatus.BAD_REQUEST,
                    "INVALID_PAGE_OFFSET"
            );
        }
        Pageable pageable = PageRequest.of(page, size, Sort.by(Sort.Direction.DESC, "paidAt", "id"));

                LocalDate date = LocalDate.now();

        LocalDateTime start = date.atStartOfDay();
        LocalDateTime end = date.plusDays(1).atStartOfDay();


        Page<Order> orderPage = orderRepository.findPaidOrdersForPeriod(
                cashierId, OrderStatus.PAID, start, end, pageable);
        
        return ( orderPage.map(order -> new RecentOrdersResponse(
                order.getId(),
                order.getType(),
                order.getPaidAt(),
                order.getPaidAmount()
        )));
    }
    
    @Transactional(readOnly = true, isolation = Isolation.REPEATABLE_READ)
    public DailySalesSummaryResponse getDailySalesSummary(long cashierId, int page, int size) {
        LocalDate date = LocalDate.now();

        LocalDateTime start = date.atStartOfDay();
        LocalDateTime end = date.plusDays(1).atStartOfDay();

        Page<RecentOrdersResponse> recentOrders = this.getRecentOrders(cashierId, page, size);
        Map<OrderType, Long> counts = new EnumMap<>(OrderType.class);
        Map<OrderType, BigDecimal> sales = new EnumMap<>(OrderType.class);
        for (OrderSalesTotals totals : orderRepository.summarizePaidOrdersForPeriod(
                cashierId, OrderStatus.PAID, start, end)) {
            counts.put(totals.getType(), totals.getOrderCount());
            sales.put(totals.getType(), totals.getPaidTotal());
        }


        BigDecimal takeawaySales = sales.getOrDefault(OrderType.TAKEAWAY, BigDecimal.ZERO);
        BigDecimal dineInSales = sales.getOrDefault(OrderType.DINE_IN, BigDecimal.ZERO);
        return new DailySalesSummaryResponse(
                date,
                takeawaySales.add(dineInSales),
                recentOrders.getTotalElements(),
                counts.getOrDefault(OrderType.TAKEAWAY, 0L),
                counts.getOrDefault(OrderType.DINE_IN, 0L),
                takeawaySales,
                dineInSales,
                recentOrders
        );
    }
}
