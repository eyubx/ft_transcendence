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
import java.nio.charset.StandardCharsets;
import java.time.DateTimeException;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.util.EnumMap;
import java.util.Map;

@Service
@RequiredArgsConstructor
public class DailySalesReportService {
    private record ReportPeriod(LocalDateTime start, LocalDateTime endExclusive) {
    }

    private static final DateTimeFormatter CSV_PAID_AT_FORMAT = DateTimeFormatter.ofPattern("uuuu-MM-dd'T'HH:mm:ss");

    private final OrderRepository orderRepository;

    @Transactional(readOnly = true, isolation = Isolation.REPEATABLE_READ)
    public Page<RecentOrdersResponse> getRecentOrders(long cashierId, int page, int size,
            String startDate, String endDate, OrderType type) {
        if (page == Integer.MAX_VALUE || page < 0 || size < 1 || size > 20) {
            throw new ApiException(HttpStatus.BAD_REQUEST, "INVALID_PAGE_SIZE");
        }

        long offset = (long) page * size;

        if (offset > Integer.MAX_VALUE) {
            throw new ApiException(
                    HttpStatus.BAD_REQUEST,
                    "INVALID_PAGE_OFFSET");
        }
        Pageable pageable = PageRequest.of(page, size, Sort.by(Sort.Direction.DESC, "paidAt", "id"));

        ReportPeriod period = resolvePeriod(startDate, endDate);
        Page<Order> orderPage;
        if (type == null) {
            orderPage = orderRepository.findPaidOrdersForPeriod(
                    cashierId, OrderStatus.PAID, period.start(), period.endExclusive(), pageable);
        } else {
            orderPage = orderRepository.findPaidOrdersForPeriodAndType(
                    cashierId, OrderStatus.PAID, period.start(), period.endExclusive(), type, pageable);
        }

        return (orderPage.map(order -> new RecentOrdersResponse(
                order.getId(),
                order.getType(),
                order.getPaidAt(),
                order.getPaidAmount())));
    }

    @Transactional(readOnly = true, isolation = Isolation.REPEATABLE_READ)
    public DailySalesSummaryResponse getDailySalesSummary(long cashierId, String startDate, String endDate) {
        ReportPeriod period = resolvePeriod(startDate, endDate);

        Map<OrderType, Long> counts = new EnumMap<>(OrderType.class);
        Map<OrderType, BigDecimal> sales = new EnumMap<>(OrderType.class);
        for (OrderSalesTotals totals : orderRepository.summarizePaidOrdersForPeriod(
                cashierId, OrderStatus.PAID, period.start(), period.endExclusive())) {
            counts.put(totals.getType(), totals.getOrderCount());
            sales.put(totals.getType(), totals.getPaidTotal());
        }

        BigDecimal takeawaySales = sales.getOrDefault(OrderType.TAKEAWAY, BigDecimal.ZERO);
        BigDecimal dineInSales = sales.getOrDefault(OrderType.DINE_IN, BigDecimal.ZERO);
        return new DailySalesSummaryResponse(
                period.start().toLocalDate(),
                takeawaySales.add(dineInSales),
                counts.getOrDefault(OrderType.TAKEAWAY, 0L) + counts.getOrDefault(OrderType.DINE_IN, 0L),
                counts.getOrDefault(OrderType.TAKEAWAY, 0L),
                counts.getOrDefault(OrderType.DINE_IN, 0L),
                takeawaySales,
                dineInSales);
    }


    @Transactional(readOnly = true, isolation = Isolation.REPEATABLE_READ)
    public byte[] generateDailySalesReportCsv(long cashierId, String startDate, String endDate) {

        ReportPeriod period = resolvePeriod(startDate, endDate);

        StringBuilder csv = new StringBuilder();
        csv.append("ID,Type,PaidAt,Amount\r\n");

        int pageNumber = 0;
        int pageSize = 100;

        Page<Order> page;

        do {
            Pageable pageable = PageRequest.of(pageNumber, pageSize, Sort.by("createdAt", "id").ascending());
            page = orderRepository.findPaidOrdersForPeriod(
                    cashierId, OrderStatus.PAID, period.start(), period.endExclusive(), pageable);
            for (Order order : page.getContent()) {
                csv.append(order.getId()).append(",");
                csv.append(order.getType()).append(",");
                csv.append(order.getPaidAt().format(CSV_PAID_AT_FORMAT)).append(",");
                csv.append(order.getPaidAmount()).append("\r\n");
            }
            pageNumber++;
        } while (page.hasNext());

        BigDecimal sales = BigDecimal.ZERO;

        for (OrderSalesTotals totals : orderRepository.summarizePaidOrdersForPeriod(
                cashierId, OrderStatus.PAID, period.start(), period.endExclusive())) {
            sales = sales.add(totals.getPaidTotal());
        }
        csv.append("\r\n");
        csv.append("TotalSales").append(",").append(sales).append("\r\n");
        return csv.toString().getBytes(StandardCharsets.UTF_8);
    }

    private ReportPeriod resolvePeriod(String startDate, String endDate) {
        if (startDate.isEmpty() && endDate.isEmpty()) {
            LocalDate today = LocalDate.now();
            return new ReportPeriod(today.atStartOfDay(), today.plusDays(1).atStartOfDay());
        }

        try {
            LocalDate start = LocalDate.parse(startDate);
            LocalDate end = LocalDate.parse(endDate);
            if (end.isBefore(start)) {
                throw new ApiException(HttpStatus.BAD_REQUEST, "INVALID_DATE_RANGE");
            }
            return new ReportPeriod(start.atStartOfDay(), end.plusDays(1).atStartOfDay());
        } catch (DateTimeException exception) {
            throw new ApiException(HttpStatus.BAD_REQUEST, "INVALID_DATE_RANGE");
        }
    }

}
