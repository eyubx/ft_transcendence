package com.ordex.backend.menu.projection;

import java.math.BigDecimal;

public interface SupplementProjection {
    Long getId();
    String getTitle();
    BigDecimal getPrice();
    String getType();
}
