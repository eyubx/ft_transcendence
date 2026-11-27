package com.ordex.backend.common.repository.projection;

import java.math.BigDecimal;

public interface DailyOrderStatsProjection {

    BigDecimal getTotalSales();

    long getOrderCount();
}
