package com.ordex.backend.cashier.interfaces;

import java.math.BigDecimal;

public interface OrderAmount {
    long getOrderId();
    BigDecimal getAmount();

}
