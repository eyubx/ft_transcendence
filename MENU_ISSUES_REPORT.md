# Menu frontend and backend issues report

**Date:** November 22, 2026  
**Audited project:** `/home/hdazia/ft_transcendence` in WSL  
**Revision at documentation time:** `c17bfd489a8998b83ad5bb37c3e202e5e276f2f2`  
**Scope:** Menu ordering, customization, cart calculations, table/session handling, and the shared SSE flow into cashier/kitchen views.

This report consolidates the initial audit, the additional 900 checks, and the focused reproduction of the missing second order. It documents findings; it does not apply application fixes. Findings describe the code at the audit date and should be retested after changes.

## 1. Test results and evidence

| Round | Checks | Passed | Failed |
|---|---:|---:|---:|
| Initial audit | 153 | 75 | 78 |
| Additional regression matrix | 900 | 439 | 461 |

These are check executions, including parameterized cases and overlapping regression coverage. Failed checks are **not** a count of independent bugs. Some findings below share a cause, especially the product customization issues.

The 900-check round comprised:

| Suite | Checks | Passed | Failed |
|---|---:|---:|---:|
| Actual frontend Zustand stores | 400 | 194 | 206 |
| Backend services and SSE routing | 350 | 202 | 148 |
| Chrome component/browser scenarios | 50 | 13 | 37 |
| PostgreSQL and Spring transaction checks | 100 | 30 | 70 |

**Test boundaries:** Browser API responses were intercepted. Backend service tests used mocked repositories; separate PostgreSQL tests used real entity mappings, repositories, transaction proxies, and the `AFTER_COMMIT` event listener. Service-level SSE cases used the actual `SseService` with test-controlled transaction scheduling. These were not 900 full deployment or login tests. The focused second-order replay additionally exercised the actual controller and exception handler through MockMvc against isolated PostgreSQL.

Application source and real application data were preserved. Temporary test servers and database containers were removed. Stock deduction at chef acceptance was outside this menu audit, following the agreed business rule.

Raw evidence:

- [Initial audit report](D:/ft_transcendence/backend/target/menu-deep-audit-20261122/menu-audit-report.txt).
- [900-check summary](D:/ft_transcendence/backend/target/menu-900-audit-20261122/summary.json).
- [Frontend store results](D:/ft_transcendence/backend/target/menu-900-audit-20261122/store-results.json).
- [Backend service/SSE results](D:/ft_transcendence/backend/target/menu-900-audit-20261122/services-results.json).
- [Browser results](D:/ft_transcendence/backend/target/menu-900-audit-20261122/browser-results.json).
- [PostgreSQL results](D:/ft_transcendence/backend/target/menu-900-audit-20261122/database-results.json).
- [Consecutive submission payloads](D:/ft_transcendence/backend/target/menu-second-order-check-20261122/captured-submissions.json).
- [Controller/database replay results](D:/ft_transcendence/backend/target/menu-second-order-check-20261122/backend-replay-results.json).

## 2. Why the second order is not created

This sequence was reproduced with the actual menu store. Its generated payloads were then replayed through the actual controller and services against isolated PostgreSQL, preserving their quantities and using fixture IDs for the catalog/table/session.

| Submission | Quantity sent | HTTP response | Persisted order count |
|---|---:|---|---:|
| First, default quantity | 1 | `200 OK` | 1 |
| Second, without adjusting quantity | 0 | `400 QUANTITY_MUST_BE_POSITIVE` | 1 |
| Following submission, explicitly set to one | 1 | `200 OK` | 2 |

The first product addition resets the shared quantity counter to zero. The next product reads that zero and submits an invalid quantity. The backend correctly rejects it before saving or publishing events. The frontend then hides the failure by clearing the cart and only logging the error.

**For this reproduced sequence, failed creation is caused by the quantity reset, not by a missing SSE connection.** SSE broadcasts changes; `POST /api/menu/orders` creates the order. The backend can create multiple valid orders in the same session, as the successful third submission demonstrates.

## 3. Findings

Priority meanings: **High** affects order acceptance, correct totals, data relationships, or reliable notifications. **Medium** affects controls, progress, navigation, or defensive validation. Build/lint findings are listed separately because they concern delivery rather than a specific ordering action.

### M01 — The cart is cleared before the server accepts the order

**Priority:** High.  
**Location:** [useOrder.ts:110](/home/hdazia/ft_transcendence/frontend/src/menu/store/useOrder.ts:110), [useOrder.ts:132](/home/hdazia/ft_transcendence/frontend/src/menu/store/useOrder.ts:132).

**Why it happens:** `Send(order)` is called without awaiting its result. The following statements immediately close the cart and replace its contents with an empty array. `Send` catches rejection and only calls `console.log`, so the caller cannot distinguish success from failure.

**Reproduction and impact:** Submit a cart and return `409`, `500`, or a network error. The cart disappears while the request is pending and stays empty after rejection. The user loses the order draft and receives no visible explanation.

**Fix direction:** Await the request, keep the cart on failure, display the backend error, and clear the submitted cart only after success. Handle the pending state explicitly.

**Evidence:** Store group `submit-failure` failed 40/40 cases. Browser cases `browser-http-400`, `browser-http-401`, `browser-http-409`, and `browser-http-500` reproduced the failure.

### M02 — Fresh takeaway orders incorrectly require a table

**Priority:** High.  
**Location:** [OrderService.java:76](/home/hdazia/ft_transcendence/backend/src/main/java/com/ordex/backend/menu/service/OrderService.java:76), [useOrder.ts:119](/home/hdazia/ft_transcendence/frontend/src/menu/store/useOrder.ts:119).

**Why it happens:** `createOrder` looks up `order.table()` before checking the order type. A fresh takeaway flow has `tableId=0`; a tableless request with `null` is also looked up. The later `setTable(null)` does not undo the earlier failed lookup.

**Reproduction and impact:** Start Take Away, add a valid product, and submit. The backend rejects the request because table zero does not exist. A previously selected valid table can hide the defect.

**Fix direction:** Require and resolve a table only for `DINE_IN`. Allow `TAKEAWAY` with a tableless open session and normalize its table field consistently.

**Evidence:** Actual browser payloads and database cases `db-lifecycle-0` and `db-lifecycle-1`.

### M03 — Adding a product resets the next quantity to zero

**Priority:** High.  
**Location:** [useOrder.ts:53](/home/hdazia/ft_transcendence/frontend/src/menu/store/useOrder.ts:53), [useOrder.ts:63](/home/hdazia/ft_transcendence/frontend/src/menu/store/useOrder.ts:63).

**Why it happens:** `createOrderItem` reads quantity from the shared `useCountNote` store, then runs:

```ts
useCountNote.setState({ counter: 0, note: '' });
```

The next product dialog uses that same store. There is no initialization back to one when the next product opens.

**Reproduction and impact:** Add product A, then add product B without pressing a quantity button. B has quantity zero. A second submission containing it receives `400 QUANTITY_MUST_BE_POSITIVE`.

**Fix direction:** Initialize/reset a new product draft to quantity one and reject invalid draft quantities before adding them to the cart. Keep the backend positive-quantity validation.

**Evidence:** Group `draft-reset`, browser draft cases, and the controller/database replay in section 2.

### M04 — Merging a cart line adds the wrong amount

**Priority:** High.  
**Location:** [useOrder.ts:35](/home/hdazia/ft_transcendence/frontend/src/menu/store/useOrder.ts:35).

**Why it happens:** `updateItem(item, num)` adds `num` to the quantity but adds only `item.price` to the line and cart totals:

```ts
quantity: c.quantity + num,
total: c.total + item.price
```

**Reproduction and impact:** Add one unit at 90 MAD, then three identical units. Quantity becomes four, but the displayed total becomes 180 MAD instead of 360 MAD before tax.

**Fix direction:** Derive the line total from its resulting quantity and unit price, or add `unitPrice * addedQuantity`. Recalculate the cart total from its lines to keep both amounts consistent.

**Evidence:** Store group `merge` failed 72/80 parameterized cases; all six browser merge scenarios failed.

### M05 — Selected supplements are missing from the displayed price

**Priority:** High.  
**Location:** [useOrder.ts:56](/home/hdazia/ft_transcendence/frontend/src/menu/store/useOrder.ts:56), [Opt.tsx:49](/home/hdazia/ft_transcendence/frontend/src/menu/components/Opt.tsx:49), [useSupplementPrice.ts](/home/hdazia/ft_transcendence/frontend/src/menu/store/useSupplementPrice.ts).

**Why it happens:** The checkbox updates `useSupplement.supplements`, but price calculation reads `useSupplementPrice.SuppPrice`. The active selection code does not update that separate price store.

**Reproduction and impact:** Select a 5 MAD extra on a 90 MAD product. The extra is included in the submitted options, but the cart still displays 90 MAD instead of 95 MAD per unit before tax. This can disagree with the amount later calculated by the backend.

**Fix direction:** Derive the selected supplement amount from the selected options, using one source of truth. Preserve separate unit product/supplement prices in the backend.

**Evidence:** Store group `supplement-price` failed all 45 cases with nonempty selections; cases without extras passed. Reproduced in Chrome.

### M06 — Supplement selections leak between products and disagree with checkboxes

**Priority:** High.  
**Location:** [useOrder.ts:58](/home/hdazia/ft_transcendence/frontend/src/menu/store/useOrder.ts:58), [useSupplement.ts:10](/home/hdazia/ft_transcendence/frontend/src/menu/store/useSupplement.ts:10), [Opt.tsx:44](/home/hdazia/ft_transcendence/frontend/src/menu/components/Opt.tsx:44).

**Why it happens:** Supplement selection is global rather than scoped to a product draft. Adding or cancelling a product does not clear it. Checkboxes are uncontrolled and do not receive a `checked` value from the store, so remounted controls can appear unchecked while their options remain selected.

**Reproduction and impact:** Select cheese for A, then open B. B inherits A's option even if B has no matching supplement. Reopen A: the checkbox can look unchecked while the stored selection remains active. The server can reject the wrong product/supplement combination, or the order can carry unintended extras.

**Fix direction:** Scope customization to the active product, control checkbox state, and clear or restore the draft deliberately on add/cancel/product changes.

**Evidence:** Store group `option-isolation` failed 20/20 cases; both audits' browser results show inherited selections and checkbox/store disagreement. M21 is another symptom of shared draft state.

### M07 — A table can have multiple open sessions

**Priority:** High.  
**Location:** [SessionService.java:25](/home/hdazia/ft_transcendence/backend/src/main/java/com/ordex/backend/menu/service/SessionService.java:25), [TablesActivity.tsx:15](/home/hdazia/ft_transcendence/frontend/src/menu/components/TablesActivity.tsx:15).

**Why it happens:** `dinInSession` always creates a new session. It does not reuse or reject an existing open session, and the creation path does not serialize competing requests for the table or enforce a one-open-session invariant. The UI also posts to create a session when an occupied table is selected.

**Reproduction and impact:** Select the same table repeatedly or simultaneously from several clients. Five simultaneous selections created five open sessions without client errors. Later operations expecting a single open session can fail or use inconsistent dining-session data.

**Fix direction:** Define whether an occupied table should reuse its open session or reject selection. Enforce that decision atomically on the server, including concurrent requests; disabling a UI button alone is insufficient.

**Evidence:** Database group `database-concurrency` failed 20/20 cases with two through five clients; sequential service and browser selection tests also reproduced it.

### M08 — A new dine-in session leaves its table available

**Priority:** High.  
**Location:** [SessionService.java:34](/home/hdazia/ft_transcendence/backend/src/main/java/com/ordex/backend/menu/service/SessionService.java:34).

**Why it happens:** Session creation calls `table.setStatus(false)`, while the UIs interpret false as available. The service also has no surrounding transaction or explicit table save. With the tested persistence boundary, changing the loaded table does not persist its state together with the session.

**Reproduction and impact:** Create a dine-in session and reload the table from PostgreSQL. It is still available, allowing other clients to treat it as free. No table-status event is published from this creation path.

**Fix direction:** Save occupied status and the session within one transaction, then publish the table change after commit. Changing the boolean alone does not solve the persistence boundary.

**Evidence:** PostgreSQL occupancy reloads; `database-occupancy` failed 5/5 cases.

### M09 — Orders can use closed or inconsistent sessions

**Priority:** High.  
**Location:** [OrderService.java:78](/home/hdazia/ft_transcendence/backend/src/main/java/com/ordex/backend/menu/service/OrderService.java:78).

**Why it happens:** The code checks only whether the supplied session exists. It does not verify `endedAt`, agreement between session/table IDs, or consistency between a tableless session and the order type.

**Reproduction and impact:** Submit with a closed session, another table's session, a tableless session for dine-in, or a dine-in session for takeaway. Inconsistent combinations were accepted. Orders can become associated with the wrong dining/payment session.

**Fix direction:** Validate open status and the session/table/type relationship before saving, under a transaction boundary that coordinates with session closure where required.

**Evidence:** The 48-case service relationship matrix and 10/10 failed PostgreSQL integrity cases.

### M10 — Login user IDs are treated as staff-account IDs

**Priority:** High.  
**Location:** [SessionService.java:28](/home/hdazia/ft_transcendence/backend/src/main/java/com/ordex/backend/menu/service/SessionService.java:28), [SessionService.java:44](/home/hdazia/ft_transcendence/backend/src/main/java/com/ordex/backend/menu/service/SessionService.java:44), [JwtAuthenticationFilter.java](/home/hdazia/ft_transcendence/backend/src/main/java/com/ordex/backend/common/security/JwtAuthenticationFilter.java), [StaffAccountRepository.java](/home/hdazia/ft_transcendence/backend/src/main/java/com/ordex/backend/common/repository/StaffAccountRepository.java).

**Why it happens:** The authentication principal is the login user's ID. Session creation passes it to `staffAccountRepository.findById`, which expects an independently generated staff-account ID.

**Reproduction and impact:** In PostgreSQL, user 1 belonged to staff account 2, but the session was accepted with staff account 1. If that numeric staff ID does not exist, the same defect instead produces `Waiter not found`.

**Fix direction:** Resolve staff through the authenticated user's relationship, for example the existing `findByUserId`, and validate the staff account as required.

**Evidence:** 20 service identity cases and five PostgreSQL association checks failed.

### M11 — Calling a waiter clears attention instead of requesting it

**Priority:** High.  
**Location:** [RestaurantTableService.java:33](/home/hdazia/ft_transcendence/backend/src/main/java/com/ordex/backend/menu/service/RestaurantTableService.java:33).

**Why it happens:** `setNeddAttention` sets `needAttention=false` before publishing `TABLE_NEEDS_ATTENTION`. The event name requests attention while the event data and persisted state say attention is not needed.

**Reproduction and impact:** Call a waiter for a table, starting from either boolean state. The stored value becomes/remains false, so a cashier attention list based on the table flag cannot show the request correctly.

**Fix direction:** Set true when requesting assistance; set false only in the resolve-attention flow. Publish matching event data after commit.

**Evidence:** Store-independent service tests and PostgreSQL persistence checks; the expanded service attention group failed 20/20 cases.

### M12 — Order-created events are premature, duplicated, and inconsistent

**Priority:** High.  
**Location:** [OrderService.java:91](/home/hdazia/ft_transcendence/backend/src/main/java/com/ordex/backend/menu/service/OrderService.java:91), [OrderService.java:101](/home/hdazia/ft_transcendence/backend/src/main/java/com/ordex/backend/menu/service/OrderService.java:101), [SseEventListener.java](/home/hdazia/ft_transcendence/backend/src/main/java/com/ordex/backend/common/sse/listener/SseEventListener.java).

**Why it happens:** The service directly sends an SSE event inside the transaction, then publishes a second event for the `AFTER_COMMIT` listener. The second call mistakenly passes `roles` as its payload instead of the order DTO:

```java
eventPublisher.publishEvent(new SseEvent(
    waiterId,
    List.of(UserRole.CHEF, UserRole.CASHIER),
    EventType.ORDER_CREATED,
    roles
));
```

**Reproduction and impact:** A successful transaction sends a structured `SseOrderStatusChanged` followed by an `ArrayList` of roles. A rolled-back transaction still sends the first event. The focused replay showed that the first event occurs while a separate database connection sees zero saved orders; the second occurs after one order is visible. Early refetches can therefore see stale data, and consumers expecting order data reject the second payload.

**Fix direction:** Publish one event containing the correct order DTO and route delivery through the after-commit listener. Remove the direct pre-commit send.

**Evidence:** All 20 PostgreSQL transaction/event cases failed the expected event-consistency rules. The focused controller replay captured event timing and payload types.

### M13 — The session-end action fails with orders or multiple sessions

**Priority:** High.  
**Location:** [SessionService.java:55](/home/hdazia/ft_transcendence/backend/src/main/java/com/ordex/backend/menu/service/SessionService.java:55), [SessionRepository.java](/home/hdazia/ft_transcendence/backend/src/main/java/com/ordex/backend/common/repository/SessionRepository.java), [Navbar.tsx:111](/home/hdazia/ft_transcendence/frontend/src/menu/components/Navbar.tsx:111).

**Why it happens:** `findByTable` expects one session without restricting the lookup to an open session. The code then physically deletes that session, even though orders reference it through a non-null foreign key. Table-state mutations are also outside a surrounding service transaction.

**Reproduction and impact:** A table with multiple sessions produces `IncorrectResultSizeDataAccessException`. A table with exactly one session and one order produces PostgreSQL foreign-key error `23503`. The intended exit/end action fails; the database protects the referenced order history from this deletion.

**Fix direction:** Define a close/end operation that preserves historical sessions, selects the intended open session, and deliberately handles unpaid or active orders. Persist related table changes together and publish the relevant event after commit.

**Evidence:** PostgreSQL cases `db-lifecycle-8` and `db-lifecycle-9`, plus the initial audit.

### M14 — Cart decrement stops at quantity ten and above

**Priority:** Medium.  
**Location:** [useOrder.ts:89](/home/hdazia/ft_transcendence/frontend/src/menu/store/useOrder.ts:89).

**Why it happens:** `hanleCartMin` immediately returns when `item.quantity >= 10`. This condition blocks decreases for larger quantities. Meanwhile, the cart's plus action can exceed ten even though the product-dialog counter caps at ten.

**Reproduction and impact:** Set quantity to ten and press minus: it remains ten. A quantity of eleven also cannot decrease through this action.

**Fix direction:** Enforce the minimum of one when decreasing. If ten is a business maximum, enforce it consistently when increasing or merging; otherwise remove the inconsistent maximum from the intended controls.

**Evidence:** Store decrement boundaries and Chrome cases `browser-minus-10` and `browser-minus-11`.

### M15 — Menu SSE is inactive and order progress is hardcoded

**Priority:** Medium.  
**Location:** [useMenu.ts:7](/home/hdazia/ft_transcendence/frontend/src/menu/Hooks/useMenu.ts:7), [OrderType.tsx:6](/home/hdazia/ft_transcendence/frontend/src/menu/components/OrderType.tsx:6), [Menu.tsx:29](/home/hdazia/ft_transcendence/frontend/src/menu/components/Menu.tsx:29).

**Why it happens:** The entire menu SSE hook and its invocation are commented out. The progress component displays literal `IDLE` and highlights index zero instead of using current order data. The commented draft hook also targets cashier query keys rather than the menu's own data.

**Reproduction and impact:** The menu does not open its own SSE connection and cannot update its displayed order progress when the kitchen changes status. The cashier separately mounts its active hook in [TerminalLayout.tsx:16](/home/hdazia/ft_transcendence/frontend/src/cashier/TerminalLayout.tsx:16).

**Fix direction:** Mount a functioning menu connection at a lifecycle level that remains active across the intended menu routes. Handle events for the relevant session/order, update menu state/query keys, and derive the progress UI from that state. Include cleanup and reconnection behavior; simply uncommenting the existing draft is insufficient.

**Evidence:** Source inspection and three browser realtime-subscription cases using a simulated authenticated waiter and active session.

### M16 — Empty and malformed requests lack deliberate validation

**Priority:** Medium.  
**Location:** [OrderController.java](/home/hdazia/ft_transcendence/backend/src/main/java/com/ordex/backend/menu/api/controller/OrderController.java), [OrderRequest.java](/home/hdazia/ft_transcendence/backend/src/main/java/com/ordex/backend/menu/api/dto/OrderRequest.java), [OrderItemRequest.java](/home/hdazia/ft_transcendence/backend/src/main/java/com/ordex/backend/menu/api/dto/OrderItemRequest.java), [OrderService.java:43](/home/hdazia/ft_transcendence/backend/src/main/java/com/ordex/backend/menu/service/OrderService.java:43).

**Why it happens:** The controller does not apply `@Valid`, the request records do not constrain these shapes, and the service dereferences item lists, supplement lists, item elements, and type without validating all of them.

**Reproduction and impact:** `items=[]` is saved as an empty order. Null item lists, null item elements, null supplement lists, and null type cause `NullPointerException` at the service boundary instead of a deliberate client error. Exact deployed HTTP responses for every malformed shape were not exercised in this audit.

**Fix direction:** Validate required fields and nested entries before processing, require a nonempty item list, and return meaningful 4xx errors. Decide explicitly whether omitted supplements mean an empty list or invalid input.

**Evidence:** Service malformed-input tests and PostgreSQL lifecycle cases. Positive-quantity rejection already works and should be preserved.

### M17 — Navigation can remain blocked after direct entry or refresh

**Priority:** Medium.  
**Location:** [Navbar.tsx:95](/home/hdazia/ft_transcendence/frontend/src/menu/components/Navbar.tsx:95).

**Why it happens:** `useBlocker(() => action === "POP")` examines the previous navigation type from `useNavigationType`, not the attempted action. After direct entry/refresh this is `POP`, so navigation can be blocked. `verifyPin` is permanently false, and no working PIN confirmation flow resolves the blocker. The effect also omits `block` from its dependencies.

**Reproduction and impact:** Load the products route as an initial entry, then navigate to the menu/table-selection route or back to an existing entry. The route stays on products with blocker state `blocked` and no actionable resolution.

**Fix direction:** Define which navigation requires confirmation, examine the attempted navigation appropriately, and provide a functioning proceed/reset flow. Keep the effect dependencies consistent with the values it reads.

**Evidence:** Actual Navbar/React Router browser tests, including all three expanded navigation cases.

### M18 — Disabled supplements can still be ordered directly

**Priority:** Medium.  
**Location:** [OrderService.java:58](/home/hdazia/ft_transcendence/backend/src/main/java/com/ordex/backend/menu/service/OrderService.java:58), [SupplementProductRepository.java](/home/hdazia/ft_transcendence/backend/src/main/java/com/ordex/backend/common/repository/SupplementProductRepository.java).

**Why it happens:** The selection endpoint uses an enabled-only lookup, but order creation uses `findByProductIdAndSupplementId` without checking its `status`.

**Reproduction and impact:** Submit a disabled product/supplement link directly. The service accepts and snapshots it even though the menu selection endpoint hides it. Null status was also accepted in the expanded checks.

**Fix direction:** Enforce the supplement availability rule at the order-creation boundary, not only in the selection API/UI.

**Evidence:** Twelve disabled/null-status service cases and two PostgreSQL lifecycle cases.

### M19 — Managers are excluded from new-order events

**Priority:** Medium.  
**Location:** [OrderService.java:87](/home/hdazia/ft_transcendence/backend/src/main/java/com/ordex/backend/menu/service/OrderService.java:87), [SseService.java](/home/hdazia/ft_transcendence/backend/src/main/java/com/ordex/backend/common/sse/service/SseService.java), [router.tsx](/home/hdazia/ft_transcendence/frontend/src/app/router.tsx).

**Why it happens:** Neither the direct nor published `ORDER_CREATED` recipient list includes `MANAGER`. `SseService` filters by exact role, while the kitchen route allows managers to use its view.

**Reproduction and impact:** A connected manager receives no new-order event from this producer, so the manager's permitted kitchen view cannot rely on this event to refresh automatically.

**Fix direction:** Include the intended manager recipients in the single corrected after-commit event, or explicitly change the product permission/notification policy if that exclusion is intentional.

**Evidence:** Role recipient inspection and actual `SseService` multi-connection routing cases.

### M20 — Failed table selection corrupts the current table/session context

**Priority:** High.  
**Location:** [TablesActivity.tsx:80](/home/hdazia/ft_transcendence/frontend/src/menu/components/TablesActivity.tsx:80), [TablesActivity.tsx:15](/home/hdazia/ft_transcendence/frontend/src/menu/components/TablesActivity.tsx:15).

**Why it happens:** The table-card click immediately executes `setTable(c.id)` before the session request succeeds. On failure, the previous `sessionId` stays in local storage, and the catch block does not restore or clear the partially changed context.

**Reproduction and impact:** Start with table 2/session 11. Select table 1 and return HTTP 409 for its session request. State becomes table 1/session 11. A later order can carry inconsistent IDs, interacting with M09.

**Fix direction:** Treat the order type, table ID, and session ID as a coherent context. Adopt the new context after success, or deliberately clear it on failure; do not leave a mixture of old and new values.

**Evidence:** Browser case `browser-table-3`.

### M21 — Cancelling a product leaks its note into another product

**Priority:** Medium; related to the draft-isolation cause in M06.  
**Location:** [Products.tsx:139](/home/hdazia/ft_transcendence/frontend/src/menu/components/Products.tsx:139), [useCountNote.ts](/home/hdazia/ft_transcendence/frontend/src/menu/store/useCountNote.ts), [useOrder.ts:54](/home/hdazia/ft_transcendence/frontend/src/menu/store/useOrder.ts:54).

**Why it happens:** Typing writes directly to the shared note store. Cancelling the product dialog does not reset that store. A different product's uncontrolled textarea can look empty, while `createOrderItem` reads the previous stored note.

**Reproduction and impact:** Write a note for A, cancel A, then add B without a note. B receives A's instruction, which can mislead the kitchen.

**Fix direction:** Give each customization dialog a scoped draft and an explicit add/cancel lifecycle. Make the visible note field reflect the same state that will be submitted.

**Evidence:** Browser case `browser-draft-0`: B had note `A-only note 0` even though its note field was not filled.

### M22 — Currency values are displayed without formatting

**Priority:** Medium.  
**Location:** [Cart.tsx:43](/home/hdazia/ft_transcendence/frontend/src/menu/components/Cart.tsx:43), [Cart.tsx:52](/home/hdazia/ft_transcendence/frontend/src/menu/components/Cart.tsx:52).

**Why it happens:** JavaScript `number` arithmetic uses binary floating point. The cart renders `c.total` and `total` directly instead of applying currency formatting, exposing representation artifacts and inconsistent decimal places/spacing.

**Reproduction and impact:** Three units at 0.10 MAD render as `0.30000000000000004 MAD`, with total `0.30000000000000004MAD`, instead of `0.30 MAD`. This is a frontend presentation defect; the backend BigDecimal snapshot is a separate concern.

**Fix direction:** Use a consistent money formatter with two fractional digits for display. Keep authoritative backend calculation and validation separate from frontend formatting.

**Evidence:** [Browser decimal-display reproduction](D:/ft_transcendence/backend/target/menu-900-audit-20261122/decimal-display-evidence.json). This supplemental diagnostic is outside the 900-check count.

### M23 — Direct products access does not require a valid order context

**Priority:** Medium.  
**Location:** [router.tsx](/home/hdazia/ft_transcendence/frontend/src/app/router.tsx), [Menu.tsx:9](/home/hdazia/ft_transcendence/frontend/src/menu/components/Menu.tsx:9), [Navbar.tsx:62](/home/hdazia/ft_transcendence/frontend/src/menu/components/Navbar.tsx:62).

**Why it happens:** The menu route checks authentication, but the products route/component does not verify that the ordering type, required table, and session have been selected. The default store has an empty type and table ID zero. Navbar actions still use that invalid table ID.

**Reproduction and impact:** Open `/menu/products` directly without a valid context. The page remains available. Calling a waiter sends `/api/menu/tables/needattention/0`; submissions can also carry invalid context. Takeaway requires a session/order type but should not require a table.

**Fix direction:** Guard products access using the correct requirements for each type: a valid dine-in table/session or a valid tableless takeaway session. Redirect incomplete flows to the appropriate selection step and disable context-dependent actions until valid.

**Evidence:** Initial browser direct-route/call-waiter cases and the expanded six-case route matrix, where four invalid contexts were not redirected.

## 4. Build and lint findings

These diagnostics were recorded during the initial audit; they are separate from the 900 logic-check count. Backend compilation succeeded. Frontend TypeScript checking failed, and menu-scoped ESLint reported six errors and one warning.

| Location | Diagnostic | Why it happens |
|---|---|---|
| [Menu.tsx:11](/home/hdazia/ft_transcendence/frontend/src/menu/components/Menu.tsx:11) | TypeScript `TS6133` and ESLint unused `fid` | State is declared and its setter is used, but its value is never read. |
| [Navbar.tsx:106](/home/hdazia/ft_transcendence/frontend/src/menu/components/Navbar.tsx:106) | Missing `block` effect dependency | The effect reads `block` but lists only `verifyPin`. This is also relevant to M17. |
| [Navbar.tsx:117](/home/hdazia/ft_transcendence/frontend/src/menu/components/Navbar.tsx:117) | Unused expression | A ternary with `null` is used as a statement for a navigation side effect. |
| [TablesActivity.tsx:47](/home/hdazia/ft_transcendence/frontend/src/menu/components/TablesActivity.tsx:47) | Unused expression | A ternary is used as a statement for logging. |
| [TablesActivity.tsx:48](/home/hdazia/ft_transcendence/frontend/src/menu/components/TablesActivity.tsx:48) | Unused expression | Same logging pattern for loading state. |
| [useOrder.ts:62](/home/hdazia/ft_transcendence/frontend/src/menu/store/useOrder.ts:62) | Unused expression | A ternary is used as a statement to choose between update/add side effects. |
| [useOrder.ts:110](/home/hdazia/ft_transcendence/frontend/src/menu/store/useOrder.ts:110) | Explicit `any` | The submission payload lacks an explicit type. This weakens checking at an important API boundary. |

Use explicit control flow where appropriate, remove or use unnecessary state, type the request payload, and correct effect dependencies together with the navigation design. Eight additional TypeScript diagnostics were outside the menu scope; their file-by-file analysis is not part of this menu report.

## 5. Availability behavior requiring a product decision

**Location:** [ProductRepository.java:35](/home/hdazia/ft_transcendence/backend/src/main/java/com/ordex/backend/common/repository/ProductRepository.java:35).

The corrected availability query hides products when an ingredient has insufficient quantity for one portion and allows exactly sufficient stock. These controls passed.

It does **not** exclude a product simply because an ingredient is inactive or expired when its quantity is sufficient. Both behaviors were reproduced with PostgreSQL. The query checks `availableQuantity < requiredAmount`, but does not include ingredient activity or expiration in that condition.

Decide whether the menu must hide those products or whether chef acceptance alone owns that validation. This is a verified behavior requiring a policy decision, not an assertion that the menu should deduct stock. The agreed deduction point remains chef acceptance.

Also clarify whether ten is a genuine per-line quantity maximum. The decrement failure in M14 is confirmed regardless; the desired maximum itself is a product rule.

## 6. What worked

- Separate product and supplement unit-price snapshots, with quantity stored separately: 120 service cases and 20 additional PostgreSQL price/quantity/derived-total cases passed.
- Rejection of null, zero, and negative quantities: the expanded 20-case group passed without saving invalid orders.
- Availability checks for insufficient, exact, and excess single-portion stock: ten expanded PostgreSQL cases passed.
- Cart persistence/rehydration: 20 cases preserved their contents and totals.
- Request serialization: 20 cases passed for IDs, notes, quantities, and supplement IDs without accepting a client-submitted price as authoritative.
- The attention event uses the after-commit listener correctly, although its current boolean value is wrong.
- The focused replay proved that multiple valid orders can be saved in one session. No general backend one-order-per-session limitation caused the second-order rejection.

## 7. Recommended implementation order

1. Fix M03 and M01 together: initialize quantity to one, await submission, retain the cart on failure, and display errors.
2. Fix displayed money: M04, M05, and M22.
3. Isolate customization drafts and visible input state: M06 and M21.
4. Correct takeaway/context handling and adoption: M02, M20, and M23.
5. Enforce session integrity and staff identity: M09 and M10.
6. Make session creation and table occupancy atomic and safe under concurrency: M07 and M08.
7. Correct attention requests and publish one valid event after commit: M11, M12, and M19.
8. Define a safe session-close flow: M13.
9. Complete menu realtime progress/navigation and defensive validation: M14 through M18.
10. Resolve menu build/lint diagnostics, then rerun the relevant regression cases.

Keep backend price/quantity controls that already passed. Do not multiply the stored unit price by quantity and then multiply it again during total calculation.
