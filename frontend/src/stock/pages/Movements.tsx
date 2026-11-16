import { MovementHistory } from "@/stock/components/movements/movement-history";
import MovementStats from "@/stock/components/movements/movement-stats";
import { MovementToolbar } from "@/stock/components/movements/movement-toolbar";
import { MovementsHeader } from "@/stock/components/movements/movements-header";
import { useDebouncedValue } from "@/stock/hooks/use-debounced-value";
import { useMovements } from "@/stock/hooks/use-movements";
import { useMovementStore } from "@/stock/stores/movement";

export default function Movements() {
  const search = useMovementStore((state) => state.search);
  const movementType = useMovementStore((state) => state.movementType);
  const page = useMovementStore((state) => state.page);
  const pageSize = useMovementStore((state) => state.pageSize);
  const setPage = useMovementStore((state) => state.setPage);
  const setPageSize = useMovementStore((state) => state.setPageSize);

  const trimmedSearch = useDebouncedValue(search, 400).trim();
  const queryParams = {
    page,
    size: pageSize,
    ...(trimmedSearch && { search: trimmedSearch }),
    ...(movementType && { movementType }),
  };
  const { data, isLoading, isFetching, isError, refetch } = useMovements(queryParams);

  return (
    <div className="space-y-6">
      <MovementsHeader />
      <MovementStats />
      <MovementToolbar
        totalElements={data?.page.totalElements ?? 0}
        isFetching={isFetching}
      />
      <MovementHistory
        movements={data?.content ?? []}
        totalElements={data?.page.totalElements ?? 0}
        page={data?.page.number ?? page}
        pageSize={pageSize}
        isLoading={isLoading}
        isError={isError && !data}
        hasFilters={Boolean(search.trim() || movementType)}
        onPageChange={setPage}
        onPageSizeChange={setPageSize}
        onRetry={() => void refetch()}
      />
    </div>
  );
}
