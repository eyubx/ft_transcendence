package com.ordex.backend.cashier.service;

import com.ordex.backend.cashier.dto.RecentOrdersResponse;
import com.ordex.backend.cashier.dto.ShiftSummaryResponse;
import com.ordex.backend.cashier.mappingDto.OrdersMapping;
import com.ordex.backend.common.entity.CashierShift;
import com.ordex.backend.common.entity.Order;
import com.ordex.backend.common.enums.OrderStatus;
import com.ordex.backend.common.enums.OrderType;
import com.ordex.backend.common.exception.ApiException;
import com.ordex.backend.common.repository.CashierShiftReposiptory;
import com.ordex.backend.common.repository.OrderRepository;
import jakarta.transaction.Transactional;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import java.math.BigDecimal;
import java.util.List;
import java.util.Map;


@Service
@RequiredArgsConstructor
@Transactional
public class ShiftServiceImpl implements ShiftService {
    private final CashierShiftReposiptory cashierShiftReposiptory;
    private  final OrderRepository orderRepository;
    private  final OrdersMapping ordersMapping;

    @Override
    public CashierShift getCashierShift(long cashierId) {

        return cashierShiftReposiptory.findByCashier_IdAndEndedAtIsNull(cashierId).orElseThrow(() ->  new ApiException(HttpStatus.NOT_FOUND , "ACTIVE_SHIFT_NOT_FOUND"));
    }

    @Override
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
        CashierShift cashierShift = getCashierShift( cashierId );
        Page<Order> orderPage  = orderRepository.findByCashierShift_IdAndStatus(cashierShift.getId(), OrderStatus.PAID, pageable);

        List<Long> orderIds = orderPage.getContent().stream().map(Order::getId).toList();
        Map<Long, BigDecimal> orderTotals = ordersMapping.calculateOrderTotal(orderIds);

        Page<RecentOrdersResponse> recentOrdersResponses = orderPage.map((o) -> new RecentOrdersResponse(
            o.getId(),
                o.getType(),
                o.getPaidAt(),
                orderTotals.getOrDefault(o.getId(), BigDecimal.ZERO).add(orderTotals.getOrDefault(o.getId(), BigDecimal.ZERO).multiply(BigDecimal.valueOf(0.10)))
        ));

        BigDecimal totalTakeawaySales = ordersMapping.calculateAllOrderTotals(
            orderRepository.findByCashierShift_IdAndTypeAndStatus(
                cashierShift.getId(), OrderType.TAKEAWAY, OrderStatus.PAID)
                .stream().map(Order::getId).toList());
        BigDecimal totalDineInSale =  ordersMapping.calculateAllOrderTotals(
            orderRepository.findByCashierShift_IdAndTypeAndStatus(
                cashierShift.getId(), OrderType.DINE_IN, OrderStatus.PAID)
                .stream().map(Order::getId).toList());
        return (new ShiftSummaryResponse(
                cashierShift.getId(),
                cashierShift.getTotalSales(),
                orderPage.getTotalElements(),
                orderRepository.coutByCashierShift_IdAndOrderType(cashierShift.getId(), OrderType.TAKEAWAY , OrderStatus.PAID),
                orderRepository.coutByCashierShift_IdAndOrderType(cashierShift.getId(), OrderType.DINE_IN, OrderStatus.PAID),
                totalTakeawaySales.add(totalTakeawaySales.multiply(BigDecimal.valueOf(0.10))),
                totalDineInSale.add(totalDineInSale.multiply(BigDecimal.valueOf(0.10))),
                recentOrdersResponses
        ));

    }
}
