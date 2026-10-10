package com.ordex.backend.cashier.api;

import com.ordex.backend.cashier.dto.SessionResponse;
import com.ordex.backend.cashier.dto.SessionBillResponse;
import com.ordex.backend.cashier.dto.TablesResponse;
import com.ordex.backend.cashier.service.CashierService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/cashier")
@RequiredArgsConstructor
public class CashierController {
    private final CashierService cashierService;


    @GetMapping("/tables")
    public ResponseEntity<TablesResponse> getTables() {
        return ResponseEntity.ok(cashierService.getAllRestaurantTable());
    }

    @GetMapping("/{tableId}/bill")
    public ResponseEntity<SessionBillResponse> getBill(@PathVariable("tableId") long tableId) {
        return ResponseEntity.ok(cashierService.getBill(tableId));
    }

    @PostMapping("/sessions/{sessionId}/pay")
    public ResponseEntity<Void> setPay(@PathVariable("sessionId") long sessionId){
        cashierService.setPayService(sessionId);
        return ResponseEntity.ok().build();
    }

}
