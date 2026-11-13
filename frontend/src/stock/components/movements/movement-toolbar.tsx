import {
  ALL_FILTER_VALUE,
  StockToolbar,
  type StockToolbarOption,
} from "@/stock/components/common/stock-toolbar";

import { movementConfig } from "@/stock/constants/movement";
import { useMovementStore } from "@/stock/stores/movement";
import type { MovementType } from "@/stock/types/movement";

type MovementToolbarProps = {
  totalElements: number;
  isFetching: boolean;
};

const MOVEMENT_FILTER_OPTIONS: StockToolbarOption[] = (
  ["PURCHASE", "USAGE", "WASTE", "ADJUSTMENT"] as const
).map((type) => ({
  value: type,
  label: movementConfig[type].label,
}));

export function MovementToolbar({
  totalElements,
  isFetching,
}: MovementToolbarProps) {
  const search = useMovementStore((state) => state.search);
  const movementType = useMovementStore((state) => state.movementType);

  const setSearch = useMovementStore((state) => state.setSearch);
  const setMovementType = useMovementStore(
    (state) => state.setMovementType,
  );
  const resetFilters = useMovementStore((state) => state.resetFilters);

  return (
    <StockToolbar
      search={search}
      onSearchChange={setSearch}
      searchPlaceholder="Search movements by ingredient..."
      searchLabel="Search movements by ingredient"
      clearSearchLabel="Clear ingredient search"
      filterValue={movementType ?? ALL_FILTER_VALUE}
      filterLabel="Filter movements by type"
      filterAllLabel="All types"
      filterOptions={MOVEMENT_FILTER_OPTIONS}
      onFilterChange={(value) =>
        setMovementType(
          value === ALL_FILTER_VALUE ? null : (value as MovementType),
        )
      }
      hasFilters={Boolean(search || movementType)}
      onReset={resetFilters}
      resultsLabel="Stock movement results"
      itemNoun="movement"
      totalElements={totalElements}
      isFetching={isFetching}
    />
  );
}
