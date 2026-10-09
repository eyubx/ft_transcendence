package com.ordex.backend.cashier.service;

import com.ordex.backend.cashier.dto.SessionBillResponse;
import com.ordex.backend.cashier.dto.SessionPayResponse;
import com.ordex.backend.cashier.dto.TablesResponse;
import com.ordex.backend.common.entity.RestaurantTable;

import java.util.List;

public interface CashierService {

    public TablesResponse getAllRestaurantTable();
    public SessionBillResponse getBill(long tableId);
    public void setPayService(long sessionId);

}
