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
  const quantityColor = isIncoming ? "text-emerald-700" : "text-red-700";
  const dateLabel = `${formatDateMovement(movement.createdAt)} at ${formatTime(movement.createdAt)}`;

  return (
    <li className="px-3 py-3 transition-colors hover:bg-[#FAFBFC] sm:px-4 sm:py-4">
      <div className="grid min-w-0 grid-cols-[2.5rem_minmax(0,1fr)_auto] items-center gap-x-3 gap-y-2 sm:grid-cols-[2.5rem_minmax(0,1fr)_auto_auto] sm:gap-x-5">
        <div className={`row-span-2 flex size-10 items-center justify-center rounded-md border ${config.background} ${config.border} ${config.color}`}>
          <Icon aria-hidden="true" className="size-[17px]" />
        </div>
        <div className="col-start-2 row-span-2 min-w-0">
          <div className="flex min-w-0 flex-wrap items-center gap-2">
            <h3 className="min-w-0 text-sm font-semibold text-[#0F172A] [overflow-wrap:anywhere]">
              {movement.ingredientName}
            </h3>
            <span className={`rounded-md border px-2 py-0.5 text-[11px] font-medium ${config.background} ${config.border} ${config.color}`}>
              {config.label}
            </span>
          </div>
          {(movement.createdByUsername || movement.orderId !== null) && (
            <div className="mt-1 flex min-w-0 flex-wrap items-center gap-x-2 gap-y-1 text-xs leading-5 text-[#64748B]">
              {movement.createdByUsername && (
                <span className="min-w-0 truncate">
                  by {movement.createdByUsername}
                </span>
              )}
              {movement.orderId !== null && <span>Order #{movement.orderId}</span>}
            </div>
          )}
        </div>
        <div className="col-start-3 row-span-2 text-right">
          <p aria-label={`Quantity change: ${change}`} className={`whitespace-nowrap text-base font-semibold tabular-nums ${quantityColor}`}>
            {change}
          </p>
          <p className="mt-1 whitespace-nowrap text-xs font-medium tabular-nums text-[#64748B]">
            {movement.price === null ? "—" : `${formatPrice(movement.price)} MAD`}
          </p>
        </div>
        <time dateTime={movement.createdAt} aria-label={dateLabel} className="col-span-3 flex items-center justify-end gap-1.5 border-t border-[#F1F5F9] pt-2 text-xs font-medium tabular-nums text-[#64748B] sm:col-span-1 sm:col-start-4 sm:row-span-2 sm:flex-col sm:items-end sm:justify-center sm:border-l sm:border-t-0 sm:pl-5 sm:pt-0">
          <span>{formatDateMovement(movement.createdAt)}</span>
          <span aria-hidden="true" className="sm:hidden">·</span>
          <span className="inline-flex items-center gap-1"><Clock aria-hidden="true" className="size-3.5" />{formatTime(movement.createdAt)}</span>
        </time>
      </div>
    </li>
  );
}
