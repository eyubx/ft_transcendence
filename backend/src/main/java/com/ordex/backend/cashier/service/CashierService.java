package com.ordex.backend.cashier.service;

import com.ordex.backend.cashier.dto.LiveOrdersResponse;
import com.ordex.backend.cashier.dto.NotificationResponse;
import com.ordex.backend.cashier.dto.SessionBillResponse;

import com.ordex.backend.cashier.dto.TablesResponse;

import java.util.List;


public interface CashierService {

    public TablesResponse getAllRestaurantTable();
    public SessionBillResponse getBill(long tableId);
    public void setPayService(long sessionId, long  cashierId);
    public void setServedService(long orderId);
    public LiveOrdersResponse getOrders();
    public void setOrderTakeAwayPayedService(long orderId, Long cashierId);
    public TablesResponse setTablesAttantionService(long  tableId);
    public List<NotificationResponse> setNotification();
}
