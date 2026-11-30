import { Clock } from "lucide-react";

import { movementConfig } from "@/stock/constants/movement";
import type { StockMovement } from "@/stock/types/movement";
import {
  formatDateMovement,
  formatPrice,
  formatTime,
} from "@/stock/utils/formatters";

type MovementLogItemProps = {
  movement: StockMovement;
};

export function MovementLogItem({ movement }: MovementLogItemProps) {
  const config = movementConfig[movement.movementType];
  const Icon = config.icon;

  const isIncoming = movement.quantityChange > 0;

  const change = isIncoming
    ? `+${movement.quantityChange}`
    : String(movement.quantityChange);

  const quantityColor = isIncoming
    ? "text-emerald-600"
    : movement.movementType === "WASTE"
      ? "text-rose-600"
      : movement.movementType === "ADJUSTMENT"
        ? "text-violet-600"
        : "text-blue-600";

  const date = formatDateMovement(movement.createdAt);

  const time = formatTime(movement.createdAt);

  const dateLabel = `${date} at ${time}`;

  const triggeredBy = movement.createdByUsername
    ? `@${movement.createdByUsername.charAt(0).toUpperCase()}${movement.createdByUsername.slice(1)}`
    : "System";

  return (
    <li className="px-3 py-3 transition-colors hover:bg-neutral-50 sm:px-4 sm:py-4">
      <div className="grid min-w-0 grid-cols-[2.5rem_minmax(0,1fr)_auto] items-center gap-x-3 gap-y-2 sm:grid-cols-[2.5rem_minmax(0,1fr)_auto_auto] sm:gap-x-5">
        <div
          className={`row-span-2 flex size-10 items-center justify-center rounded-md border ${config.background} ${config.border} ${config.color}`}
        >
          <Icon aria-hidden="true" className="size-[17px]" />
        </div>

        <div className="col-start-2 row-span-2 min-w-0">
          <h3
            className="min-w-0 truncate text-sm font-semibold text-neutral-900"
            title={movement.ingredientName}
          >
            {movement.ingredientName}
          </h3>

          <div className="mt-1.5 flex flex-wrap items-center gap-2">
            <span
              className={`rounded-md border px-2 py-0.5 text-[11px] font-medium ${config.background} ${config.border} ${config.color}`}
            >
              {config.label}
            </span>

            <span
              className={`min-w-0 max-w-[180px] truncate rounded-md border px-2 py-0.5 text-[11px] font-medium ${config.background} ${config.border} ${config.color}`}
              title={triggeredBy}
            >
              {triggeredBy}
            </span>
          </div>
        </div>
        <div className="col-start-3 row-span-2 text-right">
          <p
            aria-label={`Quantity change: ${change}`}
            className={`whitespace-nowrap text-base font-semibold tabular-nums ${quantityColor}`}
          >
            {change}
          </p>

          <p className="mt-1 whitespace-nowrap text-xs font-medium tabular-nums text-neutral-500">
            {movement.price === null
              ? "—"
              : `${formatPrice(movement.price)} MAD`}
          </p>
        </div>
        <time
          dateTime={movement.createdAt}
          aria-label={dateLabel}
          className="col-span-3 flex items-center justify-end gap-1.5 border-t border-neutral-100 pt-2 text-xs font-medium tabular-nums text-neutral-500 sm:col-span-1 sm:col-start-4 sm:row-span-2 sm:flex-col sm:items-end sm:justify-center sm:border-l sm:border-t-0 sm:pl-5 sm:pt-0"
        >
          <span>{date}</span>

          <span aria-hidden="true" className="sm:hidden">
            ·
          </span>

          <span className="inline-flex items-center gap-1">
            <Clock aria-hidden="true" className="size-3.5" />
            {time}
          </span>
        </time>
      </div>
    </li>
  );
}
