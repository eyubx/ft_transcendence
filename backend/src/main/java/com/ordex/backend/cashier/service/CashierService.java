package com.ordex.backend.cashier.service;

import com.ordex.backend.cashier.dto.LiveOrdersResponse;
import com.ordex.backend.cashier.dto.NotificationResponse;
import com.ordex.backend.cashier.dto.SessionBillResponse;

import com.ordex.backend.cashier.dto.TablesResponse;

import java.util.List;


public interface CashierService {

     TablesResponse getAllRestaurantTable();
     SessionBillResponse getBill(long tableId);
     void setPayService(long sessionId, long  cashierId);
     void setServedService(long orderId);
     LiveOrdersResponse getOrders();
     void setOrderTakeAwayPayedService(long orderId, Long cashierId);
     List<NotificationResponse> getNotification();
     TablesResponse setTablesAttantionService(long  tableId);
}
