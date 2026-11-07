import { Clock } from "lucide-react";

import { movementConfig } from "@/stock/constants/movement";
import type { StockMovement } from "@/stock/types/movement";
import {
  formatDateMovement,
  formatPrice,
  formatTime,
} from "@/stock/utils/inventory.utils";

interface MovementTimelineItemProps {
  movement: StockMovement;
}

export function MovementTimelineItem({ movement }: MovementTimelineItemProps) {
  const config = movementConfig[movement.movementType];
  const Icon = config.icon;
  const isIncoming = movement.quantityChange > 0;
  const isOutgoing = movement.quantityChange < 0;
  const quantityChange = isIncoming
    ? `+${movement.quantityChange}`
    : String(movement.quantityChange);
  const quantityColor = isIncoming
    ? "text-emerald-700"
    : isOutgoing
      ? "text-red-700"
      : "text-[#64748B]";
  const reason = movement.reason?.trim();
  const dateTimeLabel = `${formatDateMovement(movement.createdAt)} at ${formatTime(movement.createdAt)}`;

  return (
    <div className="grid min-w-0 grid-cols-[2.5rem_minmax(0,1fr)_auto] items-center gap-x-3 gap-y-2 sm:grid-cols-[2.5rem_minmax(0,1fr)_auto_auto] sm:gap-x-5">
      <div
        className={`row-span-2 flex size-10 shrink-0 items-center justify-center self-center rounded-xl border ${config.background} ${config.border} ${config.color}`}
      >
        <Icon aria-hidden="true" className="size-[17px]" />
      </div>

      <div className="col-start-2 row-span-2 row-start-1 min-w-0">
        <div className="flex min-w-0 flex-wrap items-center gap-x-2 gap-y-1">
          <h3 className="min-w-0 text-sm font-semibold leading-5 tracking-tight text-[#0F172A] [overflow-wrap:anywhere]">
            {movement.ingredientName}
          </h3>
          <span
            className={`inline-flex shrink-0 items-center rounded-md border px-2 py-0.5 text-[11px] font-medium ${config.background} ${config.border} ${config.color}`}
          >
            {config.label}
          </span>
        </div>

        <div className="mt-1 flex min-w-0 flex-wrap items-center gap-x-2 gap-y-1 text-xs leading-5 text-[#64748B]">
          {reason && (
            <span className="min-w-0 [overflow-wrap:anywhere]">
              <span className="font-medium text-[#475569]">Reason:</span> {reason}
            </span>
          )}
          {movement.orderId !== null && (
            <span className="inline-flex items-center rounded-md border border-[#E5E7EB] bg-[#F8FAFC] px-2 py-0.5 font-medium text-[#475569]">
              Order #{movement.orderId}
            </span>
          )}
          {!reason && movement.orderId === null && <span>No reason recorded</span>}
        </div>
      </div>

      <div className="col-start-3 row-span-2 row-start-1 self-center text-right">
        <p
          aria-label={`Quantity change: ${quantityChange}`}
          className={`whitespace-nowrap text-base font-semibold leading-5 tracking-tight tabular-nums ${quantityColor}`}
        >
          {quantityChange}
        </p>
        <p className="mt-1 whitespace-nowrap text-xs font-medium tabular-nums text-[#64748B]">
          {formatPrice(movement.price)} MAD
        </p>
      </div>

      <time
        dateTime={movement.createdAt}
        aria-label={dateTimeLabel}
        title={dateTimeLabel}
        className="col-span-3 row-start-3 flex items-center justify-end gap-1.5 border-t border-[#F1F5F9] pt-2 text-xs font-medium tabular-nums text-[#64748B] sm:col-span-1 sm:col-start-4 sm:row-span-2 sm:row-start-1 sm:flex-col sm:items-end sm:justify-center sm:gap-1 sm:border-l sm:border-t-0 sm:border-[#F1F5F9] sm:pl-5 sm:pt-0"
      >
        <span>{formatDateMovement(movement.createdAt)}</span>
        <span aria-hidden="true" className="sm:hidden">·</span>
        <span className="inline-flex items-center gap-1">
          <Clock aria-hidden="true" className="size-3.5" />
          {formatTime(movement.createdAt)}
        </span>
      </time>
    </div>
  );
}
