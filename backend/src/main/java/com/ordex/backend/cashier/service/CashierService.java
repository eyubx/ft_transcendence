package com.ordex.backend.cashier.service;

import com.ordex.backend.cashier.dto.LiveOrdersResponse;
import com.ordex.backend.cashier.dto.SessionBillResponse;

import com.ordex.backend.cashier.dto.TablesResponse;


public interface CashierService {

    public TablesResponse getAllRestaurantTable();
    public SessionBillResponse getBill(long tableId);
    public void setPayService(long sessionId, long  cashierId);
    public void setServedService(long orderId);
    public LiveOrdersResponse getOrders();
    public void setOrderTakeAwayPayedService(long orderId, Long cashierId);
}
