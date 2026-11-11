package com.ordex.backend.cashier.dto;
import java.util.List;

public record LiveOrdersResponse(
        int countTakeaway,
        int countDineIn, 

        int countAll,
        int countNew,
        int countPreparing,
        int countReady,
        List<LiveOrder> liveOrders
){}
