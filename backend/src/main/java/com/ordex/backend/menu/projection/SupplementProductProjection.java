package com.ordex.backend.menu.projection;

import java.math.BigDecimal;

public interface SupplementProductProjection {

    Long getId();

    BigDecimal getPrice();

    Boolean getStatus();

    SupplementInfo getSupplement();

    interface SupplementInfo {
        Long getId();
        String getTitle();
        String getType();
    }
}