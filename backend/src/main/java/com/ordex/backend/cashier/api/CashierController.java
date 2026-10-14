package com.ordex.backend.cashier.api;

import com.ordex.backend.cashier.dto.LiveOrdersResponse;
import com.ordex.backend.cashier.dto.SessionBillResponse;
import com.ordex.backend.cashier.dto.ShiftSummaryResponse;
import com.ordex.backend.cashier.dto.TablesResponse;
import com.ordex.backend.cashier.service.CashierService;
import com.ordex.backend.cashier.service.ShiftServceImpl;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/cashier")
@RequiredArgsConstructor
public class CashierController {
    private final CashierService cashierService;
    private final ShiftServceImpl shiftServce;

    @GetMapping("/tables")
    public ResponseEntity<TablesResponse> getTables() {
        return ResponseEntity.ok(cashierService.getAllRestaurantTable());
    }

    @GetMapping("/{tableId}/bill")
    public ResponseEntity<SessionBillResponse> getBill(@PathVariable("tableId") long tableId) {
        return ResponseEntity.ok(cashierService.getBill(tableId));
    }


    @PostMapping("/sessions/{sessionId}/pay")
    @PreAuthorize("hasAnyAuthority('CASHIER','MANAGER')")
    public ResponseEntity<Void> setOrderTablePay(@PathVariable("sessionId") long sessionId, @AuthenticationPrincipal Long cashierId){
        cashierService.setPayService(sessionId, cashierId);
        return ResponseEntity.ok().build();
    }

    @GetMapping("/reports/shift-summary")
    @PreAuthorize("hasAnyAuthority('CASHIER', 'MANAGER')")
    public ResponseEntity<ShiftSummaryResponse> shiftSummary(@AuthenticationPrincipal Long cashierId, @RequestParam(defaultValue = "0") int page ,  @RequestParam(defaultValue = "10") int size)
    {
        return ResponseEntity.ok(shiftServce.getshiftSummary(cashierId, page , size));
    }

    @GetMapping("/orders")
    @PreAuthorize("hasAnyAuthority('CASHIER', 'MANAGER')")
    public ResponseEntity<LiveOrdersResponse> liveOrders()
    {
        return ResponseEntity.ok(cashierService.getOrders());
    }

    @PatchMapping("/orders/{orderId}/served")
    @PreAuthorize("hasAnyAuthority('CASHIER','MANAGER')")
    public ResponseEntity<Void> setServed(@PathVariable("orderId") long orderId)
    {
        cashierService.setServedService(orderId);
        return ResponseEntity.ok().build();
    }

    @PostMapping("/orders/{orderId}/pay")
    @PreAuthorize("hasAnyAuthority('CASHIER', 'MANAGER')")
    public ResponseEntity<Void> setOrderTakeAwayPayed(@PathVariable("orderId") long orderId, @AuthenticationPrincipal Long cashierId)
    {
        cashierService.setOrderTakeAwayPayedService(orderId, cashierId);
        return ResponseEntity.ok().build();
    }


}
