package com.ordex.backend.cashier.api;

import com.ordex.backend.cashier.dto.*;
import com.ordex.backend.cashier.service.CashierService;
import com.ordex.backend.cashier.service.DailySalesReportService;
import com.ordex.backend.common.enums.OrderType;
import lombok.RequiredArgsConstructor;

import java.nio.charset.StandardCharsets;

import org.springframework.data.domain.Page;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.validation.annotation.Validated;
import org.springframework.web.bind.annotation.*;


@RestController
@RequestMapping("/api/cashier")
@RequiredArgsConstructor
@Validated
public class CashierController {
    private final CashierService cashierService;
    private final DailySalesReportService dailySalesReportService;

    // Table part
    @GetMapping("/tables")
    @PreAuthorize("hasAnyAuthority('CASHIER','MANAGER')")
    public ResponseEntity<RestaurantTableResponse> getTables() {
        return ResponseEntity.ok(cashierService.getAllRestaurantTable());
    }

    @GetMapping("/tables/{tableId}/bill")
    @PreAuthorize("hasAnyAuthority('CASHIER','MANAGER')")
    public ResponseEntity<SessionBillResponse> getBill(@PathVariable("tableId") long tableId) {
        return ResponseEntity.ok(cashierService.getBill(tableId));
    }

    @PatchMapping("/tables/{tableId}/attention")
    @PreAuthorize("hasAnyAuthority('CASHIER','MANAGER')")
    public ResponseEntity<RestaurantTableInfo> setTablesAttention(@PathVariable("tableId") long tableId,
            @AuthenticationPrincipal Long cashierId) {
        return ResponseEntity.ok(cashierService.setTablesAttentionService(cashierId, tableId));
    }

    // Payment part
    @PatchMapping("/orders/{orderId}/pay")
    @PreAuthorize("hasAnyAuthority('CASHIER', 'MANAGER')")
    public ResponseEntity<Void> setOrderTakeAwayPayed(@PathVariable("orderId") long orderId,
            @AuthenticationPrincipal Long cashierId) {
        cashierService.setOrderTakeAwayPayedService(orderId, cashierId);
        return ResponseEntity.ok().build();
    }

    @PatchMapping("/table/order/{orderId}/pay")
    @PreAuthorize("hasAnyAuthority('CASHIER', 'MANAGER')")
    public ResponseEntity<Void> setTableOrderPayed(@PathVariable("orderId") Long orderId,
            @AuthenticationPrincipal Long cashierId) {

        cashierService.setTableOrderPayed(orderId, cashierId);
        return ResponseEntity.ok().build();

    }

    @PatchMapping("/sessions/{sessionId}/pay")
    @PreAuthorize("hasAnyAuthority('CASHIER','MANAGER')")
    public ResponseEntity<Void> setOrderTablePay(@PathVariable("sessionId") long sessionId,
            @AuthenticationPrincipal Long cashierId) {
        cashierService.setTablePayService(sessionId, cashierId);
        return ResponseEntity.ok().build();
    }

    // Report part
    @GetMapping("/reports/shift-summary")
    @PreAuthorize("hasAnyAuthority('CASHIER', 'MANAGER')")
    public ResponseEntity<DailySalesSummaryResponse> dailySalesSummary(@AuthenticationPrincipal Long cashierId,
            @RequestParam(defaultValue = "") String startDate, @RequestParam(defaultValue = "") String endDate) {
        return ResponseEntity.ok(dailySalesReportService.getDailySalesSummary(cashierId, startDate, endDate));
    }

    @GetMapping("/reports/recentOrders")
    @PreAuthorize ("hasAnyAuthority('CASHIER', 'MANAGER')")
    public ResponseEntity<Page<RecentOrdersResponse>> recentOrders(@AuthenticationPrincipal Long cashierId,
            @RequestParam(defaultValue = "0") Integer page, @RequestParam(defaultValue = "10") Integer size,
            @RequestParam(defaultValue = "") String startDate, @RequestParam(defaultValue = "") String endDate,
            @RequestParam(name = "type", required = false) OrderType type) {
        return ResponseEntity.ok(dailySalesReportService.getRecentOrders(cashierId, page, size, startDate, endDate, type));
    }
    
    // Order part
    @GetMapping("/orders")
    @PreAuthorize("hasAnyAuthority('CASHIER', 'MANAGER')")
    public ResponseEntity<LiveOrdersResponse> liveOrders() {
        return ResponseEntity.ok(cashierService.getOrders());
    }

    @PatchMapping("/orders/{orderId}/served")
    @PreAuthorize("hasAnyAuthority('CASHIER','MANAGER')")
    public ResponseEntity<Void> setServed(@PathVariable("orderId") long orderId,
            @AuthenticationPrincipal Long cashierId) {
        cashierService.setServedOrderService(orderId, cashierId);
        return ResponseEntity.ok().build();
    }

    @GetMapping(value = "/export/csv" , produces ="text/csv")
    @PreAuthorize("hasAnyAuthority('CASHIER','MANAGER')")
    public ResponseEntity<byte[]> exportCsv(@AuthenticationPrincipal Long cashierId, @RequestParam(defaultValue = "") String startDate, @RequestParam(defaultValue = "") String endDate)
    {
        byte[] csv = dailySalesReportService.generateDailySalesReportCsv(cashierId, startDate, endDate);
        return ResponseEntity.ok().contentType(
                new MediaType("text", "csv", StandardCharsets.UTF_8)
            )
            .body(csv);
    }
}
