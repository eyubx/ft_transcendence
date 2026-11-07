import { RefreshCw } from "lucide-react";

import { Button } from "@/app/components/ui/button";
import { MovementTimelineItem } from "@/stock/components/movements/movement-timeline-item";
import MovementTimelineSkeleton from "@/stock/components/movements/movement-timeline-skeleton";
import type { StockMovement } from "@/stock/types/movement";

type MovementHistoryProps = {
  movements: StockMovement[];
  isLoading: boolean;
  isError: boolean;
  onRetry: () => void;
};

export function MovementHistory({
  movements,
  isLoading,
  isError,
  onRetry,
}: MovementHistoryProps) {
  const sortedMovements = [...movements].sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
  );

  return (
    <div className="space-y-5">
      {isLoading ? (
        <MovementTimelineSkeleton />
      ) : isError && movements.length === 0 ? (
        <div
          role="alert"
          className="rounded-xl border border-red-200 bg-red-50 px-4 py-8 text-center"
        >
          <p className="text-sm font-medium text-red-800">
            Could not load stock movements.
          </p>
          <Button
            type="button"
            variant="outline"
            className="mt-3 h-10 border-red-200 bg-white text-red-800 hover:bg-red-100"
            onClick={onRetry}
          >
            <RefreshCw aria-hidden="true" />
            Try again
          </Button>
        </div>
      ) : movements.length === 0 ? (
        <p className="rounded-xl border border-[#E5E7EB] bg-white py-12 text-center text-sm text-[#64748B]">
          No stock movements found.
        </p>
      ) : (
        <>
          {isError && (
            <div
              role="alert"
              className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-red-200 bg-red-50 p-3.5 text-sm text-red-800"
            >
              <span>Could not refresh movement history.</span>
              <Button
                type="button"
                variant="outline"
                className="h-9 border-red-200 bg-white text-red-800 hover:bg-red-100"
                onClick={onRetry}
              >
                Try again
              </Button>
            </div>
          )}
          <div className="overflow-hidden rounded-xl border border-[#E5E7EB] bg-white">
            <ol
              aria-label="Stock movement timeline"
              className="divide-y divide-[#F1F5F9]"
            >
              {sortedMovements.map((movement) => (
                <li
                  key={movement.id}
                  className="px-3 py-3 transition-colors hover:bg-[#FAFBFC] sm:px-4 sm:py-4"
                >
                  <MovementTimelineItem movement={movement} />
                </li>
              ))}
            </ol>
          </div>
        </>
      )}
    </div>
  );
}
