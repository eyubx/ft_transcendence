package com.ordex.backend.cashier.dto;

import java.math.BigDecimal;
import java.util.List;

public record LiveOrdersResponse(
        int countTakeaway,
        int countDineIn, 

        int countAll,
        int countNew,
        int countPreparing,
        int countReady,

        BigDecimal totalPrice,
        List<LiveOrder> liveOrders
){}
