import { ArrowUpRight, CalendarClock, Timer } from "lucide-react";
import { Link } from "react-router";

import { Skeleton } from "@/app/components/ui/skeleton";
import {
  EXPIRING_LIMIT,
  EXPIRING_WINDOW_DAYS,
} from "@/stock/constants/expiring";
import { useExpiringIngredients } from "@/stock/hooks/use-expiring-ingredients";
import { useInventoryStore } from "@/stock/stores/inventory";
import type { ExpiringIngredient } from "@/stock/types/inventory";
import { formatDate } from "@/stock/utils/formatters";

const toneFor = (daysLeft: number) => {
  if (daysLeft <= 0) {
    return {
      iconClass: "bg-red-50 text-red-500",
      pillClass: "bg-red-50 text-red-600",
      label: daysLeft === 0 ? "Today" : "Expired",
    };
  }

  if (daysLeft === 1) {
    return {
      iconClass: "bg-orange-50 text-orange-500",
      pillClass: "bg-orange-50 text-orange-600",
      label: "Tomorrow",
    };
  }

  return {
    iconClass: "bg-emerald-50 text-emerald-600",
    pillClass: "bg-emerald-50 text-emerald-700",
    label: `${daysLeft}d left`,
  };
};

function ExpiringRow({ ingredient }: { ingredient: ExpiringIngredient }) {
  const tone = toneFor(ingredient.daysLeft);

  return (
    <li className="flex items-center gap-3 px-4 py-3 transition-colors hover:bg-[#FAFAFB] sm:px-5">
      <span
        className={`flex size-9 shrink-0 items-center justify-center rounded-md ${tone.iconClass}`}
      >
        <Timer aria-hidden="true" className="size-[17px] stroke-[1.8]" />
      </span>

      <div className="min-w-0 flex-1">
        <p className="truncate text-[13px] font-medium leading-5 text-[#0F172A]">
          {ingredient.name}
        </p>
        <p className="text-[11px] leading-4 text-[#6E6E73]">
          Expires {formatDate(ingredient.expirationDate)}
        </p>
      </div>

      <span
        className={`shrink-0 rounded-md px-2 py-1 text-[10px] font-medium leading-3 tabular-nums ${tone.pillClass}`}
      >
        {tone.label}
      </span>
    </li>
  );
}

export function ExpiringSoon() {
  const { data, isLoading, isError } = useExpiringIngredients();
  const setStatus = useInventoryStore((state) => state.setStatus);

  const items = data?.items ?? [];
  const total = data?.total ?? 0;

  return (
    <section className="flex w-full flex-col overflow-hidden rounded-md border border-[#E5E7EB] bg-white">
      <header className="flex items-start justify-between gap-3 bg-gradient-to-r from-[#fa2c2c] via-[#DC2626] to-[#EF4444] px-4 py-4 sm:px-5">
        <div className="flex min-w-0 items-center gap-3">
          <span className="flex size-9 shrink-0 items-center justify-center rounded-md border border-white/25 bg-white/15 text-white shadow-sm">
            <CalendarClock
              aria-hidden="true"
              className="size-[17px] stroke-[1.8]"
            />
          </span>

          <div className="min-w-0">
            <div className="flex items-center gap-1.5">
              <h2 className="text-[14px] font-semibold leading-5 tracking-[-0.01em] text-white">
                Expiring Soon
              </h2>
              {!isLoading && total > 0 && (
                <span className="rounded-md bg-white/20 px-1.5 py-px text-[10px] font-semibold leading-4 tabular-nums text-white">
                  {total}
                </span>
              )}
            </div>
            <p className="text-[11px] leading-4 text-white/75">
              Expired or next {EXPIRING_WINDOW_DAYS} days
            </p>
          </div>
        </div>

        <Link
          to="/stock/inventory"
          onClick={() => setStatus("EXPIRED")}
          className="
            inline-flex
            h-8
            shrink-0
            items-center
            gap-1
            rounded-md
            border
            border-white/20
            px-2.5
            text-[11px]
            font-medium
            text-white
            transition-colors
            hover:bg-white/20
            focus-visible:outline-none
            focus-visible:ring-2
            focus-visible:ring-white/60
          "
        >
          View all
          <ArrowUpRight aria-hidden="true" className="size-3.5" />
        </Link>
      </header>

      {isLoading ? (
        <ul className="border-t border-[#F1F2F4]">
          {Array.from({ length: EXPIRING_LIMIT }, (_, row) => (
            <li
              key={row}
              className="flex items-center gap-3 px-4 py-2.5 sm:px-5"
            >
              <Skeleton className="size-9 shrink-0 rounded-md" />
              <div className="flex-1 space-y-1.5">
                <Skeleton className="h-3.5 w-28 rounded-md" />
                <Skeleton className="h-3 w-20 rounded-md" />
              </div>
              <Skeleton className="h-5 w-12 rounded-md" />
            </li>
          ))}
        </ul>
      ) : isError ? (
        <p
          role="alert"
          className="border-t border-[#F1F2F4] px-4 py-6 text-center text-[12px] leading-[18px] text-[#6E6E73] sm:px-5"
        >
          Expiring ingredients are unavailable right now.
        </p>
      ) : items.length === 0 ? (
        <p className="border-t border-[#F1F2F4] px-4 py-6 text-center text-[12px] leading-[18px] text-[#6E6E73] sm:px-5">
          Nothing is expired or expiring soon.
        </p>
      ) : (
        <ul className="max-h-[288px] overflow-y-auto overscroll-contain my-2">
          {items.map((ingredient) => (
            <ExpiringRow key={ingredient.id} ingredient={ingredient} />
          ))}
        </ul>
      )}
    </section>
  );
}
