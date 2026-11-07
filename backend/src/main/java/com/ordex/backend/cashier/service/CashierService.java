package com.ordex.backend.cashier.service;

import com.ordex.backend.cashier.dto.*;

import java.util.List;


public interface CashierService {

     RestaurantTableResponse getAllRestaurantTable();
     SessionBillResponse getBill(long tableId);
     void setTablePayService(long sessionId, long  cashierId);
     void setServedOrderService(long orderId, Long cashierId);
     LiveOrdersResponse getOrders();
     void setOrderTakeAwayPayedService(long orderId, Long cashierId);
     List<NotificationResponse> getNotification();
     RestaurantTableInfo setTablesAttentionService(Long cashier, long  tableId);
     void setTableOrderPayed(Long orderId, Long cashierId);
}
