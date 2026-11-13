# Stock Movements: Backend-to-Frontend Learning Guide

This guide walks through the Stock Movements feature from the database query to the log list in React. For the shared Inventory and Movement frontend structure, see [stock-modules-guide.md](stock-modules-guide.md).

## 1. What a movement represents

An **ingredient** is the current stock record. A **movement** is one historical event that changed that stock. Purchases, usage, waste, and manual adjustments are separate movement records.

The movement record contains a signed quantity change:

- A positive value adds stock, such as a purchase of `+12`.
- A negative value removes stock, such as usage of `-3` or waste of `-1`.
- An adjustment can move stock either direction.

Movement counts and stock quantities answer different questions. The stats endpoint counts records by type. It does not add up `quantityChange`.

The response DTO currently exposes:

| Field | Meaning | Frontend note |
| --- | --- | --- |
| `id` | Unique movement record ID | Use as the React list key. |
| `ingredientId` | Related ingredient ID | Useful for links or ingredient-specific history. |
| `ingredientName` | Ingredient name at response time | Main search/display label. |
| `movementType` | `PURCHASE`, `USAGE`, `WASTE`, or `ADJUSTMENT` | Use the same uppercase enum values in requests. |
| `quantityChange` | Signed quantity change | Keep the sign; do not convert removals to positive values. |
| `price` | Price recorded for the movement | The Java DTO uses `Double`; consider `number | null` if the database permits missing prices. |
| `reason` | Optional explanation | May be `null`; render a fallback. |
| `orderId` | Optional related order ID | May be `null`; only show an order reference when present. |
| `createdAt` | Creation timestamp | JSON is represented as a string in TypeScript. |

The source DTO is [IngredientMovementResponse.java](../../backend/src/main/java/com/ordex/backend/stockmovement/api/dto/IngredientMovementResponse.java), and the frontend shape is [movement.ts](../src/stock/types/movement.ts).

## 2. Request flow at a glance

```mermaid
flowchart LR
    UI[Movements page] --> Stats[MovementStats component]
    Stats --> Hook[useMovementStats]
    Hook --> Query[movementStatsQuery]
    Query --> Service[movementService]
    Service --> HTTP[GET /api/stock/movements/stats]
    UI --> Toolbar[MovementToolbar]
    Toolbar --> List[useMovements page query]
    List --> ListService[GET movement page]
    UI --> History[MovementHistory]
    History --> Pagination[MovementPagination]
    HTTP --> Controller[StockMovementController]
    ListService --> Controller
    Controller --> Domain[IngredientMovementService]
    Domain --> Repo[IngredientMovementRepository]
    Repo --> DB[(Database)]
    DB --> Repo --> Domain --> Controller --> HTTP --> Service
    Service --> Stats
```

`MovementStats` owns its stats request, like `InventoryStats` owns inventory stats. The movement Zustand store owns search, type, page, and page-size state, following the Inventory store pattern. The page reads that state, requests one backend page through `useMovements`, then passes `content` and page metadata to the toolbar and history presenter. Search and type are sent to the backend, and previous/next controls request the selected zero-based page.

Each layer has one job:

1. **Controller** reads and validates HTTP parameters, then delegates.
2. **Service** applies application rules and maps database entities to API DTOs.
3. **Repository** performs the database query and counts.
4. **DTO** defines the JSON contract. It keeps persistence entities out of the HTTP response.
5. **Frontend service** performs HTTP requests and adapts the response to the shape the UI uses.
6. **React Query** owns request lifecycle and caching.
7. **Page container** connects query state and user actions to presentation components.
8. **Presenter components** render the header, states, and timeline.

## 3. Backend API contract

### List, search, type filter, and pagination

```http
GET /api/stock/movements?page=0&size=10&search=tomato&movementType=PURCHASE
```

All parameters are optional:

| Parameter | Default / limit | Meaning |
| --- | --- | --- |
| `page` | `0`; cannot be negative | Zero-based page number. The first page is `0`. |
| `size` | `10`; maximum `100` | Number of records in one response. |
| `search` | Omitted means no name filter; maximum 100 characters | Case-insensitive partial match against `ingredient.name`. |
| `movementType` | Omitted means every type | One of the four uppercase enum values. |

The controller sorts by `createdAt DESC`, then `id DESC`. The second sort field gives movements with the same timestamp a stable order. See [StockMovementController.java](../../backend/src/main/java/com/ordex/backend/stockmovement/api/StockMovementController.java).

The backend returns a **page object**, not a JSON array:

```json
{
  "content": [
    {
      "id": 41,
      "ingredientId": 8,
      "ingredientName": "Tomato",
      "movementType": "PURCHASE",
      "quantityChange": 12.0,
      "price": 1.8,
      "reason": "Supplier delivery",
      "orderId": null,
      "createdAt": "2026-11-06T04:34:00"
    }
  ],
  "page": {
    "size": 10,
    "number": 0,
    "totalElements": 1,
    "totalPages": 1
  }
}
```

The `content` array is the current page's records. The `page` object is metadata for navigation and result counts. Spring is configured to serialize pages in this shape in [SpringDataConfig.java](../../backend/src/main/java/com/ordex/backend/config/SpringDataConfig.java).

### Movement record counts

```http
GET /api/stock/movements/stats
```

Example response:

```json
{
  "totalMovements": 135,
  "purchases": 62,
  "usage": 48,
  "waste": 9,
  "adjustments": 16
}
```

These are **record counts across all movements**. They are not filtered by the current search or type filter, and they are not quantity totals. The response type is [MovementStatsResponse.java](../../backend/src/main/java/com/ordex/backend/stockmovement/api/dto/MovementStatsResponse.java).

### Existing ingredient history endpoint

```http
GET /api/stock/movements/ingredient/8
```

This endpoint returns a list for one ingredient and remains separate from the paginated all-movements endpoint.

### What the API does not currently search

The current `search` parameter matches **ingredient name only**. It does not search `reason` or `orderId`. If the product later needs those fields searchable, add those predicates to the repository query and document the expanded contract before wiring those controls into the page.

There is no public `POST /api/stock/movements` route in this controller. Movement creation is performed by existing stock/order business flows through the service. Do not add an “Add Movement” button unless a supported creation workflow is designed.

## 4. How the backend implementation works

### Controller: HTTP boundary

In `StockMovementController`, Spring converts query-string values into Java parameters. `@Min`, `@Max`, and `@Size` validate them. `PageRequest.of(...)` combines the page, size, and sort into a `Pageable` object.

The controller does not query the database itself. It calls `ingredientMovementService.getMovements(...)` and returns the service result as HTTP JSON. This keeps transport details separate from business logic.

### Service: application behavior and DTO mapping

`IngredientMovementService.java` is the service **interface**: it declares which movement operations the rest of the application can call. `IngredientMovementServiceImpl.java` is its implementation: it decides how to perform those operations. Keeping the contract separate from the implementation makes the controller depend on the movement capability, not on implementation details.

`IngredientMovementServiceImpl.getMovements(...)` trims the search string. It then calls the repository and maps each `IngredientMovement` entity to an `IngredientMovementResponse` with `Page.map(this::toResponse)`.

`Page.map` is useful because it changes the items in `content` while retaining the page metadata. The UI receives response DTOs without receiving JPA entities.

`getMovementStats()` calls repository count methods and builds the stats DTO. This implementation performs one overall count and one count for each movement type.

Movement writes use `createMovement(...)`. That method validates movement data, reloads the managed ingredient, prevents stock from going below zero, updates the ingredient quantity, and saves the movement record. Its write behavior is separate from the read/search work described here.

### Repository: database query

`IngredientMovementRepository.findMovements(...)` contains the search and type predicates:

- An empty search string disables the name predicate.
- Otherwise, `LOWER(...) LIKE LOWER(CONCAT('%', :search, '%'))` provides a case-insensitive partial name match.
- A `null` type disables the type predicate; a non-null type requires an exact enum match.
- The `Pageable` argument lets Spring Data apply the requested limit, offset, and sort.

The repository also provides `countByMovementType(...)`, which Spring Data derives from the method name. The service can use it without writing a separate SQL query.

## 5. Frontend code today

The stats component owns the stats query. The page owns the movement-list query; Zustand owns its filter and paging state. The page passes the selected records and response metadata to the presenters:

| File | Responsibility |
| --- | --- |
| [Movements.tsx](../src/stock/pages/Movements.tsx) | Reads movement controls from Zustand, calls the list query, and composes the page. |
| [movement.ts store](../src/stock/stores/movement.ts) | Owns search, type, page, and page-size state, resetting to page zero when filters change. |
| [movementService.ts](../src/stock/service/movementService.ts) | Calls the paginated list and global stats endpoints. |
| [movementQueries.ts](../src/stock/queries/movementQueries.ts) | Defines the parameterized list query and separate stats query. |
| [useMovements.ts](../src/stock/hooks/useMovements.ts) | Wraps `useQuery` for the selected movement page. |
| [useMovementStats.ts](../src/stock/hooks/useMovementStats.ts) | Gives the stats component its movement stats query state. |
| [movement-stats.tsx](../src/stock/components/movements/movement-stats.tsx) | Owns the movement stats query, prepares five movement count cards, and passes them to the shared renderer. |
| [movement-toolbar.tsx](../src/stock/components/movements/movement-toolbar.tsx) | Renders ingredient search, movement type filter, clear filters, and result count. |
| [movement-history.tsx](../src/stock/components/movements/movement-history.tsx) | Renders the current page of movement logs and its loading/empty/error states. |
| [movement-pagination.tsx](../src/stock/components/movements/movement-pagination.tsx) | Keeps the pagination component named within the Movement module. |
| [stock-pagination.tsx](../src/stock/components/common/stock-pagination.tsx) | Shares page size, result range, and previous/next controls across stock lists. |
| [movement-log-item.tsx](../src/stock/components/movements/movement-log-item.tsx) | Renders one signed movement log row. |
| [movement-history-skeleton.tsx](../src/stock/components/movements/movement-history-skeleton.tsx) | Reserves space during the initial page load. |
| [stock-stats-grid.tsx](../src/stock/components/common/stock-stats-grid.tsx) | Renders the shared card typography, spacing, colors, and loading skeletons for both Inventory and Movements. |
| [inventory-stats.tsx](../src/stock/components/inventory/inventory-stats.tsx) | Prepares the four ingredient stock cards and uses the same shared renderer. |
| [movement.ts](../src/stock/types/movement.ts) | Defines frontend movement and page response types. |
| [movement.ts constants](../src/stock/constants/movement.ts) | Maps each enum value to a label, icon, and visual tokens. |

The current page renders the five backend record counts, a movement toolbar, and a paginated log. Search matches ingredient names, and the type selector sends the backend enum value. `InventoryStats` and `MovementStats` each own their own query and prepare their own card data; both use `StockStatsGrid` for the shared layout and loading skeletons.

### Why the `movements is not iterable` error happened

The old frontend expected this:

```ts
StockMovement[]
```

The backend now returns this:

```ts
MovementPageResponse // an object with `content` and `page`
```

The earlier timeline presenter copied the array with `[...movements]`. JavaScript can spread an array, but it cannot spread a plain page object, so the browser reported “movements is not iterable.” A TypeScript generic such as `api.get<StockMovement[]>()` does not convert or validate JSON at runtime; it only tells the compiler what the programmer expects.

The current movement service returns `MovementPageResponse` for the list endpoint. `useMovements` requests the selected page through React Query. `Movements.tsx` reads records from `data.content` and passes `data.page` values to the history and pagination components.

For a small history, fetching all pages into one array is simple. For a growing history, server-driven pagination is more efficient and uses the page metadata directly.

## 6. Current pagination and filters

The current page uses server-driven pagination, following Inventory's page controls. It requests one page at a time and uses `page.number`, `page.size`, `page.totalElements`, and `page.totalPages` from the API response. The backend already sorts newest first, so the UI displays each page in the order it receives it.

The Zustand store follows [inventory.ts](../src/stock/stores/inventory.ts). It owns search, type, page, and page-size state, and resets the page to zero when a filter or page size changes. The toolbar reads and updates search/type state; search is debounced before the page request. Both filters are sent to the backend.

Because filters are sent with the page request, the backend applies them to the complete matching movement set before selecting a page. Searching only the current page on the client would incorrectly hide matches on other pages.

Current request type:

```ts
export type GetMovementsParams = {
  page: number;
  size: number;
  search?: string;
  movementType?: MovementType;
};
```

Current service and query shape:

```ts
export async function getMovements(
  params: GetMovementsParams,
): Promise<MovementPageResponse> {
  const response = await api.get<MovementPageResponse>(
    "/api/stock/movements",
    { params },
  );
  return response.data;
}

export const movementQuery = (params: GetMovementsParams) =>
  queryOptions({
    queryKey: ["stock", "movements", params],
    queryFn: () => getMovements(params),
  });
```

The current stats key is `['stock', 'movement-stats']`; the list key is `['stock', 'movements', params]`. Page, size, search, and movement type all affect the response, so they belong in the key.

The Inventory example is [Inventory.tsx](../src/stock/pages/Inventory.tsx), with its request params in [inventoryQueries.ts](../src/stock/queries/inventoryQueries.ts) and page metadata in [inventory.ts](../src/stock/types/inventory.ts). Follow the same data flow, but keep movement-specific types and controls.

### Current page data flow

1. **Start at page zero.** The movement store initializes `page` to `0`, matching Spring's zero-based pagination.
2. **Build request params.** The page sends the store's current page and size, debounced ingredient search, and optional movement type.
3. **Cache by params.** React Query stores each combination separately through the list query key.
4. **Read the page response.** Render records from `data.content` and counts from `data.page`.
5. **Change pages.** Previous/next controls update the page; the page-size selector resets the page to zero.
6. **Preserve backend order.** Do not sort movement rows in the frontend.
7. **Keep stats separate.** `MovementStats` owns its `/stats` query like `InventoryStats`; the counts are global, not derived from the current page.

### Example container data selection

```ts
const { data, isLoading } = useMovements(params);

const movements = data?.content ?? [];
const totalElements = data?.page.totalElements ?? 0;
```

`content` contains only the selected page. `totalElements` counts all records matching the request filters, not just the visible rows.

### Stats should be their own query

The stats endpoint has a different response and lifecycle from the page query. `MovementStats` calls `useMovementStats`, which uses the separate `['stock', 'movement-stats']` key. Stats stay independent from the list pages and always describe all movement records.

Use labels such as “Purchase records” or “Purchases” with supporting text “records.” Do not label the purchase count as a purchase quantity: the backend returns the number of movement rows.

## 7. UI behavior and accessibility checklist

- Search has a visible label, clear control, and visible keyboard focus ring.
- The type filter shows human-readable labels and sends the uppercase enum to the backend.
- Search/type changes reset to page zero; result range uses server page metadata.
- Previous/next controls and page-size selection are keyboard accessible.
- The skeleton is a separate component; an initial error offers a retry action.
- Quantity keeps its sign and uses a text label as well as color to distinguish incoming/outgoing stock.
- Nullable reason/order fields have sensible fallbacks and never render `null` as text.
- Loading and error feedback belongs with the component that owns the query. The page has no manual refetch button.
- The backend ordering is preserved within each requested page.
- Movement type labels and signed values communicate the record type and stock direction without relying on color alone.
- Keep the existing font, shared buttons/selects, spacing, and Tailwind conventions. Do not add a fake create/export action.

## 8. Manual API checks while learning

Use the backend's local URL and your normal authenticated development session/token if the endpoint is protected. Inspect the JSON body in the browser Network tab or with `curl`.

```bash
# First page, 10 records
curl 'http://localhost:8080/api/stock/movements?page=0&size=10'

# Partial, case-insensitive ingredient search
curl 'http://localhost:8080/api/stock/movements?page=0&size=10&search=tom'

# Combine ingredient search and movement type
curl 'http://localhost:8080/api/stock/movements?page=0&size=10&search=tom&movementType=PURCHASE'

# Global record counts
curl 'http://localhost:8080/api/stock/movements/stats'
```

Check these behaviors:

1. A page of size `2` has at most two rows in `content`, while `page.totalElements` describes all matching rows.
2. `page=1` retrieves the next page because page numbers start at zero.
3. A partial name such as `tom` matches names containing those letters regardless of case.
4. Combining `search` and `movementType` requires both predicates to match.
5. The stats do not change when the list request adds a search or type filter.
6. `size=101`, a negative page, or a search longer than 100 characters should fail validation.
7. Requests with no matching rows return an empty `content` array and zero total elements; they are not server errors.

## 9. Common mistakes and the concept behind each one

| Mistake | Why it breaks | Correct idea |
| --- | --- | --- |
| Spread a `Page` object as an array | A page is an object; its list is `content`. | Normalize at the service boundary or render `data.content`. |
| Type `api.get<T>()` and assume the server changed shape | TypeScript generics are erased and do not parse JSON. | Match the DTO type to the real response and use runtime checks when accepting multiple shapes. |
| Show only the current page count as the total | `content.length` counts visible rows only. | Use `page.totalElements`. |
| Derive global stats from visible movements | Pagination omits the rest of the database. | Use `/stats`. |
| Search reason/order in the UI while backend only searches names | The server never applies those predicates. | Extend the API/repository first, or label the UI accurately. |
| Put filters outside the query key | Cached results may be reused for different filters. | Include all response-changing params in the React Query key. |
| Reset filters but keep the old page index | The new result set may not have that page. | Set page to `0` on search/type changes. |
| Treat `quantityChange` as always positive | You lose the direction of stock movement. | Keep the signed number and format the plus sign only for positive values. |
| Add a create button because the page is an activity page | The current controller has no public movement-create route. | Only expose actions supported by a real backend workflow. |

## 10. Suggested learning order

Read the code in this order and explain each layer to yourself before moving on:

1. [StockMovementController.java](../../backend/src/main/java/com/ordex/backend/stockmovement/api/StockMovementController.java): What comes from HTTP, and what is validated?
2. [IngredientMovementService.java](../../backend/src/main/java/com/ordex/backend/stockmovement/service/IngredientMovementService.java) and [IngredientMovementServiceImpl.java](../../backend/src/main/java/com/ordex/backend/stockmovement/service/IngredientMovementServiceImpl.java): What behavior belongs in the service, and how does the entity become a DTO?
3. [IngredientMovementRepository.java](../../backend/src/main/java/com/ordex/backend/common/repository/IngredientMovementRepository.java): How do optional search/type filters become a database query?
4. [movement.ts](../src/stock/types/movement.ts): Which fields can be null, and what is the page shape?
5. [movement.ts store](../src/stock/stores/movement.ts): How does Zustand keep filters and the selected page together?
6. [movementService.ts](../src/stock/service/movementService.ts): Where is HTTP JSON adapted to the UI's expected shape?
7. [movementQueries.ts](../src/stock/queries/movementQueries.ts) and [useMovements.ts](../src/stock/hooks/useMovements.ts): How do page and filter params identify a cached list request?
8. [movement-toolbar.tsx](../src/stock/components/movements/movement-toolbar.tsx), [movement-pagination.tsx](../src/stock/components/movements/movement-pagination.tsx), and [stock-pagination.tsx](../src/stock/components/common/stock-pagination.tsx): How do controls update backend request params while sharing the page controls?
9. [movement-history.tsx](../src/stock/components/movements/movement-history.tsx), [movement-history-skeleton.tsx](../src/stock/components/movements/movement-history-skeleton.tsx), and [movement-log-item.tsx](../src/stock/components/movements/movement-log-item.tsx): How does the presenter handle loading states and render one record?
10. [movement-stats.tsx](../src/stock/components/movements/movement-stats.tsx) and [stock-stats-grid.tsx](../src/stock/components/common/stock-stats-grid.tsx): How does the stats component fetch independently and reuse the shared cards?
11. [Movements.tsx](../src/stock/pages/Movements.tsx): How does the page combine the stats component and paginated list container?

If you can trace one movement from the JPA repository result to one timeline row, you understand the most important part of the feature.
