package com.ordex.backend.cashier.mappingDto;

import java.math.BigDecimal;
import java.math.RoundingMode;

public final class PaymentAmounts {
    private static final BigDecimal VAT_RATE = new BigDecimal("0.10");

    private PaymentAmounts() {
    }

    public static BigDecimal tax(BigDecimal subtotal) {
        return subtotal.multiply(VAT_RATE).setScale(2, RoundingMode.HALF_UP);
    }

    public static BigDecimal total(BigDecimal subtotal) {
        return subtotal.add(tax(subtotal));
    }
}
