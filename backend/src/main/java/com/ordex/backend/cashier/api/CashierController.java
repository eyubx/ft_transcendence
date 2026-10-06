package com.ordex.backend.cashier.api;

import com.ordex.backend.cashier.TestingDto.CreateSessionRequest;
import com.ordex.backend.cashier.dto.SessionBillResponse;
import com.ordex.backend.cashier.dto.TablesResponse;
import com.ordex.backend.cashier.service.CashierServiceImpl;
import com.ordex.backend.common.entity.RestaurantTable;
import com.ordex.backend.common.entity.Session;
import com.ordex.backend.common.entity.User;
import com.ordex.backend.common.repository.RestaurantTableRepository;
import com.ordex.backend.common.repository.SessionRepository;
import com.ordex.backend.common.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.apache.coyote.Response;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/cashier")
@RequiredArgsConstructor
public class CashierController {

    private final CashierServiceImpl cashierService;
    private final SessionRepository sessionRepository; // testing purpose
    private final RestaurantTableRepository restaurantTableRepository; // testing purpose
    private final UserRepository userRepository; // testing purpose

    @GetMapping("/tables")
    public ResponseEntity<TablesResponse> getTables() {
        return ResponseEntity.ok(cashierService.getAllRestaurantTable());
    }

    /*Find the table; return 404 if it does not exist.
    Find its active session (endedAt == null).
    Retrieve that session’s orders.
    Return order IDs, statuses, items, supplements, and the combined total.
    Exclude refused orders from the payable total.*/

    @GetMapping("/{tableId}/bill")
    public ResponseEntity<Session> getBill(@PathVariable("tableId") long tableId) {

/*        Session session = sessionRepository.findByTable_IdAndEndedAtIsNull(tableId).orElseThrow(()  -> new ResponseStatusException(
                HttpStatus.NOT_FOUND, "The session that have this table does not exist"));

        SessionBillResponse sessionBillResponse(

                )*/
    }


    // add tables for testing purpose
    @PostMapping("/createTables")
    public ResponseEntity<List<RestaurantTable>> createTables(
            @RequestBody List<RestaurantTable> tables) {

        List<RestaurantTable> savedTables =
                restaurantTableRepository.saveAll(tables);

        return ResponseEntity.status(HttpStatus.CREATED).body(savedTables);
    }

    @PostMapping("/sessions")
    public ResponseEntity<Session> createSession(
            @RequestBody CreateSessionRequest request) {

        RestaurantTable table = restaurantTableRepository
                .findById(request.tableId())
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND, "Table not found"));

        User waiter = userRepository.findById(request.waiter()).orElseThrow(
                () -> new ResponseStatusException(HttpStatus.NOT_FOUND, "User not found")
        );

        if (sessionRepository
                .findByTable_IdAndEndedAtIsNull(request.tableId())
                .isPresent()) {
            throw new ResponseStatusException(
                    HttpStatus.CONFLICT, "Table already has an active session");
        }

        Session session = Session.builder()
                .table(table)
                .waiter(waiter)
                .startedAt(LocalDateTime.now())
                .build();

        return ResponseEntity.status(HttpStatus.CREATED)
                .body(sessionRepository.save(session));
    }

    // ending of methods endpoint

}
