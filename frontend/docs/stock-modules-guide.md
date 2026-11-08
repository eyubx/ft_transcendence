# Inventory and Movement: How the Stock Pages Fit Together

This guide is a short map for making changes safely. The detailed Movement API walkthrough is in [stock-movements-guide.md](stock-movements-guide.md).

## Shared request flow

```mermaid
flowchart LR
    Toolbar[Toolbar] --> Store[Zustand filters and page]
    Store --> Page[Page container]
    Page --> Hook[useQuery hook]
    Hook --> Query[Query options and key]
    Query --> Service[API service]
    Service --> Backend[Page response]
    Backend --> Page
    Page --> List[Table or movement history]
    Page --> Stats[Stats component]
```

Both pages use the same boundaries: the toolbar edits filter state, the page builds request parameters, the query hook fetches the API response, and list components render it. Stats components own a separate query and share the layout in [stock-stats-grid.tsx](../src/stock/components/common/stock-stats-grid.tsx).

## File map

| Concern | Inventory | Movements |
| --- | --- | --- |
| Page container | [Inventory.tsx](../src/stock/pages/Inventory.tsx) | [Movements.tsx](../src/stock/pages/Movements.tsx) |
| Filter and paging state | [inventory.ts store](../src/stock/stores/inventory.ts) | [movement.ts store](../src/stock/stores/movement.ts) |
| Filter controls | [inventory-toolbar.tsx](../src/stock/components/inventory/inventory-toolbar.tsx) | [movement-toolbar.tsx](../src/stock/components/movements/movement-toolbar.tsx) |
| List presenter | [inventory-table.tsx](../src/stock/components/inventory/inventory-table.tsx) | [movement-history.tsx](../src/stock/components/movements/movement-history.tsx) |
| List details | [inventory-table-content.tsx](../src/stock/components/inventory/inventory-table-content.tsx), [inventory-columns.tsx](../src/stock/components/inventory/inventory-columns.tsx) | [movement-log-item.tsx](../src/stock/components/movements/movement-log-item.tsx) |
| Loading rows | [inventory-table-skeleton.tsx](../src/stock/components/inventory/inventory-table-skeleton.tsx) | [movement-history-skeleton.tsx](../src/stock/components/movements/movement-history-skeleton.tsx) |
| Shared page controls | [stock-pagination.tsx](../src/stock/components/common/stock-pagination.tsx) | [stock-pagination.tsx](../src/stock/components/common/stock-pagination.tsx) |
| Inventory header actions | [inventory-dialog-placeholders.tsx](../src/stock/components/inventory/inventory-dialog-placeholders.tsx) keeps the existing dialog placeholders separate from list/query logic. | — |
| Stats | [inventory-stats.tsx](../src/stock/components/inventory/inventory-stats.tsx) | [movement-stats.tsx](../src/stock/components/movements/movement-stats.tsx) |
| Query and hook | [inventoryQueries.ts](../src/stock/queries/inventoryQueries.ts), [useInventory.ts](../src/stock/hooks/useInventory.ts) | [movementQueries.ts](../src/stock/queries/movementQueries.ts), [useMovements.ts](../src/stock/hooks/useMovements.ts) |
| HTTP and response types | [inventoryService.ts](../src/stock/service/inventoryService.ts), [inventory.ts](../src/stock/types/inventory.ts) | [movementService.ts](../src/stock/service/movementService.ts), [movement.ts](../src/stock/types/movement.ts) |

## Complete current file index

```text
src/stock/StockLayout.tsx
src/stock/components/common/Header.tsx
src/stock/components/common/stock-pagination.tsx
src/stock/components/common/stock-stats-grid.tsx
src/stock/components/inventory/inventory-columns.tsx
src/stock/components/inventory/inventory-dialog-placeholders.tsx
src/stock/components/inventory/inventory-header.tsx
src/stock/components/inventory/inventory-pagination.tsx
src/stock/components/inventory/inventory-stats.tsx
src/stock/components/inventory/inventory-table-content.tsx
src/stock/components/inventory/inventory-table-header.tsx
src/stock/components/inventory/inventory-table-skeleton.tsx
src/stock/components/inventory/inventory-table.tsx
src/stock/components/inventory/inventory-toolbar.tsx
src/stock/components/movements/movement-history-skeleton.tsx
src/stock/components/movements/movement-history.tsx
src/stock/components/movements/movement-log-item.tsx
src/stock/components/movements/movement-pagination.tsx
src/stock/components/movements/movement-stats.tsx
src/stock/components/movements/movement-toolbar.tsx
src/stock/components/movements/movements-header.tsx
src/stock/components/sidebar/sidebar-navItem.tsx
src/stock/components/sidebar/sidebar-navigation.tsx
src/stock/components/sidebar/sidebar-user.tsx
src/stock/components/sidebar/sidebar.tsx
src/stock/constants/movement.ts
src/stock/constants/sidebar.ts
src/stock/constants/stockstatus.ts
src/stock/hooks/useDebouncedValue.ts
src/stock/hooks/useInventory.ts
src/stock/hooks/useInventoryStats.ts
src/stock/hooks/useMovementStats.ts
src/stock/hooks/useMovements.ts
src/stock/pages/Analytics.tsx
src/stock/pages/Dashboard.tsx
src/stock/pages/Inventory.tsx
src/stock/pages/Movements.tsx
src/stock/queries/inventoryQueries.ts
src/stock/queries/movementQueries.ts
src/stock/service/inventoryService.ts
src/stock/service/movementService.ts
src/stock/stores/inventory.ts
src/stock/stores/movement.ts
src/stock/types/inventory.ts
src/stock/types/movement.ts
src/stock/types/sidebar.ts
src/stock/utils/inventory.utils.ts
```

Dashboard and Analytics remain because the app router and sidebar expose those pages. They are currently page placeholders. Settings was removed because it had no active route; its broken sidebar link and stale route comments were removed with it.

## Responsibilities

- **Store:** Holds search/filter/page state only. Changing a filter or page size resets the page to zero.
- **Page:** Reads the store, debounces search, builds typed request parameters, and connects query state to presenters.
- **Query options:** Include every response-changing parameter in the React Query key.
- **Service:** Calls the API and returns its response without reshaping the backend page.
- **Presenter:** Renders loading, error, empty, and data states. It does not call the API.
- **Stats component:** Fetches its own global summary and passes prepared values to the shared stats grid.
- **Shared pagination:** Displays the result range and updates the zero-based page or page size.

The backend response is a `Page`: rows are in `content`; `page.number`, `page.size`, `page.totalElements`, and `page.totalPages` describe pagination. Keep the backend order. Search and filters should be sent to the server so matches across the full inventory/history are included.

## A safe change sequence

1. Add or update the request and response types.
2. Update the service function to pass API parameters.
3. Put the parameters in the query key and connect them through the hook.
4. Add store state only for controls users need to retain across components.
5. Keep fetching and parameter construction in the page container.
6. Keep rendering and interaction feedback in focused presenters.
7. Update this map when a file responsibility changes.

Avoid duplicating pagination math, fetching from a toolbar/table, sorting paged records in the browser, or deriving global stats from one page of rows.
