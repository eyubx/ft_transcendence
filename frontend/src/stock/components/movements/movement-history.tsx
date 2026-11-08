import { Button } from "@/app/components/ui/button";
import { MovementPagination } from "@/stock/components/movements/movement-pagination";
import MovementHistorySkeleton from "@/stock/components/movements/movement-history-skeleton";
import { MovementLogItem } from "@/stock/components/movements/movement-log-item";
import type { StockMovement } from "@/stock/types/movement";

type MovementHistoryProps = {
  movements: StockMovement[];
  totalElements: number;
  page: number;
  pageSize: number;
  isLoading: boolean;
  isError: boolean;
  hasFilters: boolean;
  onPageChange: (page: number) => void;
  onPageSizeChange: (size: number) => void;
  onRetry: () => void;
};

export function MovementHistory({
  movements, totalElements, page, pageSize, isLoading, isError, hasFilters,
  onPageChange, onPageSizeChange, onRetry,
}: MovementHistoryProps) {
  if (isError) {
    return (
      <section role="alert" className="rounded-xl border border-red-200 bg-red-50 px-4 py-8 text-center">
        <p className="text-sm font-medium text-red-800">Could not load movement history.</p>
        <Button type="button" variant="outline" className="mt-3 h-11 border-red-200 bg-white text-red-800 hover:bg-red-100" onClick={onRetry}>Try again</Button>
      </section>
    );
  }

  return (
    <section className="space-y-4">
      <div>
        <h2 className="text-base font-semibold tracking-tight text-[#0F172A]">Movement history</h2>
        <p className="mt-1 text-xs text-[#64748B]">Recent stock changes, quantities and reasons.</p>
      </div>
      <div aria-busy={isLoading} className="overflow-hidden rounded-xl border border-[#E5E7EB] bg-white">
        {isLoading ? <MovementHistorySkeleton /> : movements.length > 0 ? (
          <ol aria-label="Stock movement logs" className="divide-y divide-[#F1F5F9]">
            {movements.map((movement) => <MovementLogItem key={movement.id} movement={movement} />)}
          </ol>
        ) : (
          <p className="py-12 text-center text-sm text-[#64748B]">
            {hasFilters ? "No movements match these filters." : "No stock movements recorded yet."}
          </p>
        )}
        <MovementPagination page={page} pageSize={pageSize} totalElements={totalElements} onPageChange={onPageChange} onPageSizeChange={onPageSizeChange} />
      </div>
    </section>
  );
}
