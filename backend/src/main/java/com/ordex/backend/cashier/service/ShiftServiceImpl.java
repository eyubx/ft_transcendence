package com.ordex.backend.cashier.service;

import com.ordex.backend.cashier.dto.RecentOrdersResponse;
import com.ordex.backend.cashier.dto.ShiftSummaryResponse;
import com.ordex.backend.cashier.interfaces.ShiftOrderTotals;
import com.ordex.backend.common.entity.CashierShift;
import com.ordex.backend.common.entity.Order;
import com.ordex.backend.common.enums.OrderStatus;
import com.ordex.backend.common.enums.OrderType;
import com.ordex.backend.common.exception.ApiException;
import com.ordex.backend.common.repository.CashierShiftReposiptory;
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
import java.util.EnumMap;
import java.util.Map;

@Service
@RequiredArgsConstructor
@Transactional
public class ShiftServiceImpl implements ShiftService {
    private final CashierShiftReposiptory cashierShiftReposiptory;
    private  final OrderRepository orderRepository;

    @Override
    public CashierShift getCashierShift(long cashierId) {

        return cashierShiftReposiptory.findByCashier_IdAndEndedAtIsNull(cashierId).orElseThrow(() ->  new ApiException(HttpStatus.NOT_FOUND , "ACTIVE_SHIFT_NOT_FOUND"));
    }

    @Override
    @Transactional(readOnly = true, isolation = Isolation.REPEATABLE_READ)
    public ShiftSummaryResponse getshiftSummary(long  cashierId , Integer page , Integer size) {

       if ( page >= (Integer.MAX_VALUE)|| page < 0 || size < 1 || size > 20) {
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
        CashierShift shift = cashierShiftReposiptory.findOneByCashier_IdAndEndedAtIsNull(cashierId)
                .orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "ACTIVE_SHIFT_NOT_FOUND"));

        Page<Order> orderPage = orderRepository.findByCashierShift_IdAndStatus(shift.getId(), OrderStatus.PAID, pageable);

        Map<OrderType, Long> counts = new EnumMap<>(OrderType.class);
        Map<OrderType, BigDecimal> sales = new EnumMap<>(OrderType.class);
        for (ShiftOrderTotals totals : orderRepository.summarizeShiftOrders(shift.getId(), OrderStatus.PAID)) {
            counts.put(totals.getType(), totals.getOrderCount());
            sales.put(totals.getType(), totals.getPaidTotal());
        }

        Page<RecentOrdersResponse> recentOrders = orderPage.map(order -> new RecentOrdersResponse(
                order.getId(),
                order.getType(),
                order.getPaidAt(),
                order.getPaidAmount()
        ));

        return new ShiftSummaryResponse(
                shift.getId(),
                shift.getTotalSales(),
                orderPage.getTotalElements(),
                counts.getOrDefault(OrderType.TAKEAWAY, 0L),
                counts.getOrDefault(OrderType.DINE_IN, 0L),
                sales.getOrDefault(OrderType.TAKEAWAY, BigDecimal.ZERO),
                sales.getOrDefault(OrderType.DINE_IN, BigDecimal.ZERO),
                recentOrders
        );
    }
}
