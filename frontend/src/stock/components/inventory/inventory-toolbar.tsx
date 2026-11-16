import {
  ALL_FILTER_VALUE,
  StockToolbar,
} from "@/stock/components/common/stock-toolbar";

import { statusOptions } from "@/stock/constants/stock-status";
import { useInventoryStore } from "@/stock/stores/inventory";
import type { StockStatus } from "@/stock/types/inventory";

type InventoryToolbarProps = {
  totalElements: number;
  isFetching: boolean;
};

export function InventoryToolbar({
  totalElements,
  isFetching,
}: InventoryToolbarProps) {
  const search = useInventoryStore((state) => state.search);
  const status = useInventoryStore((state) => state.status);

  const setSearch = useInventoryStore((state) => state.setSearch);
  const setStatus = useInventoryStore((state) => state.setStatus);
  const resetFilters = useInventoryStore((state) => state.resetFilters);

  return (
    <StockToolbar
      search={search}
      onSearchChange={setSearch}
      searchPlaceholder="Search ingredients by name..."
      searchLabel="Search ingredients"
      clearSearchLabel="Clear search"
      filterValue={status ?? ALL_FILTER_VALUE}
      filterLabel="Filter ingredients by stock status"
      filterAllLabel="All statuses"
      filterOptions={statusOptions}
      onFilterChange={(value) =>
        setStatus(
          value === ALL_FILTER_VALUE ? null : (value as StockStatus),
        )
      }
      hasFilters={Boolean(search || status)}
      onReset={resetFilters}
      resultsLabel="Inventory results"
      itemNoun="ingredient"
      totalElements={totalElements}
      isFetching={isFetching}
    />
  );
}
