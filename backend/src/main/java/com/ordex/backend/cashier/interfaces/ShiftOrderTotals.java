package com.ordex.backend.cashier.interfaces;

import java.math.BigDecimal;

import com.ordex.backend.common.enums.OrderType;

public interface ShiftOrderTotals {
    OrderType getType();
    long getOrderCount();
    BigDecimal getPaidTotal();
}
