package com.ordex.backend.cashier.api;

import com.ordex.backend.cashier.dto.CreateSessionRequest;
import com.ordex.backend.cashier.dto.SessionResponse;
import com.ordex.backend.cashier.dto.SessionBillResponse;
import com.ordex.backend.cashier.dto.TablesResponse;
import com.ordex.backend.cashier.service.CashierService;
import com.ordex.backend.cashier.service.SessionService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/cashier")
@RequiredArgsConstructor
public class CashierController {
    private final CashierService cashierService;
    // TEMP_SESSION_TEST_ONLY: remove with the temporary endpoints; see mockup data/TEMPORARY_TESTING.md.
    private final SessionService sessionService;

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

    // BEGIN TEMP_SESSION_TEST_ONLY: session lifecycle is outside the cashier feature scope.
    @PostMapping("/sessions")
    public ResponseEntity<SessionResponse> createSession(@RequestBody CreateSessionRequest request) {
        var result = sessionService.open(request);
        return ResponseEntity.status(result.created() ? HttpStatus.CREATED : HttpStatus.OK).body(result.session());
    }

    @PostMapping("/sessions/{sessionId}/end")
    public ResponseEntity<SessionResponse> endSession(@PathVariable long sessionId) {
        return ResponseEntity.ok(sessionService.end(sessionId));
    }
    // END TEMP_SESSION_TEST_ONLY
}
