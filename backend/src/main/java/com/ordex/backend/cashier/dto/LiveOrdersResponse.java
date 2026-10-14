package com.ordex.backend.cashier.dto;

import java.util.List;

public record LiveOrdersResponse(
        int countTakeaway,
        int countDineIn,
        List<LiveOrder> liveOrders
){}
