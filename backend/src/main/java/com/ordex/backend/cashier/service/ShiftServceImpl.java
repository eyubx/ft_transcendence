package com.ordex.backend.cashier.service;

import com.ordex.backend.cashier.dto.RecentOrdersResponse;
import com.ordex.backend.cashier.dto.ShiftSummaryResponse;
import com.ordex.backend.cashier.mappingDto.OrdersMapping;
import com.ordex.backend.common.entity.CashierShift;
import com.ordex.backend.common.entity.Order;
import com.ordex.backend.common.enums.OrderStatus;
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
import java.util.Map;


@Service
@RequiredArgsConstructor
@Transactional
public class ShiftServceImpl implements ShiftService {
    private final CashierShiftReposiptory cashierShiftReposiptory;
    private  final OrderRepository orderRepository;
    private  final OrdersMapping ordersMapping;

    @Override
    public CashierShift getCashierShift(long cashierId) {

        return cashierShiftReposiptory.findByCashier_IdAndEndedAtIsNull(cashierId).orElseThrow(() ->  new ApiException(HttpStatus.CONFLICT , "ACTIVE_SHIFT_NOT_FOUND"));
    }



    @Override
    public ShiftSummaryResponse getshiftSummary(long  cashierId , int page , int size) {



        if (page < 0 || size < 1 || size > 20) {
            throw new ApiException(HttpStatus.BAD_REQUEST, "INVALID_PAGE_SIZE");
        }

        Pageable pageable = PageRequest.of(page, size, Sort.by(Sort.Direction.DESC, "paidAt", "id"));
//        CashierShift cashierShift = cashierShiftReposiptory.findByCashier_IdAndEndedAtIsNull(cashierId).orElseThrow(() ->  new ApiException(HttpStatus.BAD_REQUEST, "ACTIVE_SHIFT_NOT_FOUND"));

        CashierShift cashierShift = getCashierShift( cashierId );
        Page<Order> orderPage  = orderRepository.findByCashierShift_IdAndStatus(cashierShift.getId(), OrderStatus.PAID, pageable);
        Map<Long, BigDecimal> orderTotals = ordersMapping.calculateOrderTotals(orderPage.getContent());

        Page<RecentOrdersResponse> recentOrdersResponses = orderPage.map((o) -> new RecentOrdersResponse(
            o.getId(),
                o.getType(),
                o.getPaidAt(),
                orderTotals.getOrDefault(o.getId(), BigDecimal.ZERO)
        ));

        return (new ShiftSummaryResponse(
                cashierShift.getId(),
                cashierShift.getTotalSales(),
                orderPage.getTotalElements(),
                recentOrdersResponses
        ));

    }


}
