package com.ordex.backend.cashier.service;

import com.ordex.backend.cashier.dto.ShiftSummaryResponse;
import com.ordex.backend.common.entity.CashierShift;

public interface ShiftService {

     CashierShift getCashierShift(long cashierId);
     ShiftSummaryResponse getshiftSummary(long cashierId, int page, int size);

}
