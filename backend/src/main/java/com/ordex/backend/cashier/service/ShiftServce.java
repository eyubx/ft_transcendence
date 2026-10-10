package com.ordex.backend.cashier.service;

import com.ordex.backend.common.entity.CashierShift;
import com.ordex.backend.common.exception.ApiException;
import com.ordex.backend.common.repository.CashierShiftReposiptory;
import jakarta.transaction.Transactional;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
@Transactional
public class ShiftServce {
    private final CashierShiftReposiptory cashierShiftReposiptory;

    public CashierShift getCashierShift(long cashierId) {

        return cashierShiftReposiptory.findByCashier_IdAndEndedAtIsNull(cashierId).orElseThrow(() ->  new ApiException(HttpStatus.CONFLICT , "ACTIVE_SHIFT_NOT_FOUND"));
    }

}
