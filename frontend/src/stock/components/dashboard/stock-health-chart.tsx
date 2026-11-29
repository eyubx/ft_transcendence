import { useState } from "react";
import { useNavigate } from "react-router";
import { Cell, Pie, PieChart, ResponsiveContainer } from "recharts";
import { Boxes } from "lucide-react";

import { Skeleton } from "@/app/components/ui/skeleton";
import { useInventoryStats } from "@/stock/hooks/use-inventory-stats";
import { useInventoryStore } from "@/stock/stores/inventory";

import type { StockStatus } from "@/stock/types/inventory";

type StockSlice = {
  status: StockStatus;
  label: string;
  value: number;
  color: string;
};

function buildSlices({
  totalIngredients,
  lowStock,
  outOfStock,
  expired,
}: {
  totalIngredients: number;
  lowStock: number;
  outOfStock: number;
  expired: number;
}): StockSlice[] {
  const inStock = Math.max(
    0,
    totalIngredients - lowStock - outOfStock - expired,
  );

  return [
    { status: "IN_STOCK", label: "In stock", value: inStock, color: "#10B981" },
    {
      status: "LOW_STOCK",
      label: "Low stock",
      value: lowStock,
      color: "#F59E0B",
    },
    {
      status: "OUT_OF_STOCK",
      label: "Out of stock",
      value: outOfStock,
      color: "#64748B",
    },
    { status: "EXPIRED", label: "Expired", value: expired, color: "#DC2626" },
  ];
}

export function StockHealthChart() {
  const navigate = useNavigate();
  const setStatus = useInventoryStore((state) => state.setStatus);
  const { data, isLoading, isError } = useInventoryStats();

  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const slices = buildSlices({
    totalIngredients: data?.totalIngredients ?? 0,
    lowStock: data?.lowStock ?? 0,
    outOfStock: data?.outOfStock ?? 0,
    expired: data?.expired ?? 0,
  });

  const total = slices.reduce((sum, slice) => sum + slice.value, 0);
  const activeSlice = activeIndex === null ? null : slices[activeIndex];

  const openInventory = (status: StockStatus) => {
    setStatus(status);
    navigate("/stock/inventory");
  };

  return (
    <section className="flex w-full flex-col overflow-hidden rounded-md border border-[#E5E7EB] bg-white lg:col-span-2">
      <header className="flex items-start justify-between gap-3 border-b border-[#F1F2F4] px-4 py-4 sm:px-5">
        <div className="flex min-w-0 items-center gap-3">
          <span className="flex size-9 shrink-0 items-center justify-center rounded-md bg-[#F5F5F7] text-[#1D1D1F]">
            <Boxes aria-hidden="true" className="size-[17px] stroke-[1.8]" />
          </span>

          <div className="min-w-0">
            <h2 className="text-[14px] font-semibold leading-5 tracking-[-0.01em] text-[#0F172A]">
              Stock health
            </h2>
            <p className="text-[11px] leading-4 text-[#6E6E73]">
              Active ingredients by status
            </p>
          </div>
        </div>

        <p className="shrink-0 text-[11px] leading-4 text-[#6E6E73]">
          Click a status to filter
        </p>
      </header>

      {isLoading ? (
        <div className="flex flex-col items-center gap-4 px-4 py-6 sm:flex-row sm:px-5">
          <Skeleton className="size-[184px] rounded-full" />
          <div className="w-full flex-1 space-y-2.5">
            {[0, 1, 2, 3].map((row) => (
              <Skeleton key={row} className="h-8 w-full rounded-md" />
            ))}
          </div>
        </div>
      ) : isError ? (
        <p
          role="alert"
          className="px-4 py-10 text-center text-[12px] leading-[18px] text-[#6E6E73] sm:px-5"
        >
          Stock breakdown is unavailable right now.
        </p>
      ) : total === 0 ? (
        <p className="px-4 py-10 text-center text-[12px] leading-[18px] text-[#6E6E73] sm:px-5">
          No active ingredients to chart yet.
        </p>
        
      ) : (
        <div className="flex flex-1 flex-col items-center gap-5 px-4 py-5 sm:flex-row sm:gap-6 sm:px-5">
          <div className="relative w-full max-w-[220px]">
            <ResponsiveContainer width="100%" height={184}>
              <PieChart>
                <Pie
                  data={slices}
                  dataKey="value"
                  nameKey="label"
                  innerRadius={58}
                  outerRadius={84}
                  paddingAngle={2}
                  startAngle={90}
                  endAngle={-270}
                  stroke="#FFFFFF"
                  strokeWidth={2}
                  onMouseEnter={(_, index) => setActiveIndex(index)}
                  onMouseLeave={() => setActiveIndex(null)}
                  onClick={(_, index) => openInventory(slices[index].status)}
                  className="cursor-pointer focus:outline-none"
                >
                  {slices.map((slice, index) => (
                    <Cell
                      key={slice.status}
                      fill={slice.color}
                      fillOpacity={
                        activeIndex === null || activeIndex === index ? 1 : 0.35
                      }
                    />
                  ))}
                </Pie>
              </PieChart>
            </ResponsiveContainer>

            <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center">
              <span className="text-[11px] leading-4 text-[#6E6E73]">
                {activeSlice ? activeSlice.label : "Total"}
              </span>
              <span className="text-[22px] font-semibold leading-7 tabular-nums text-[#0F172A]">
                {activeSlice ? activeSlice.value : total}
              </span>
              <span className="text-[10px] leading-4 tabular-nums text-[#6E6E73]">
                {activeSlice
                  ? `${Math.round((activeSlice.value / total) * 100)}% of stock`
                  : "ingredients"}
              </span>
            </div>
          </div>

          <ul className="w-full flex-1 space-y-1.5">
            {slices.map((slice, index) => (
              <li key={slice.status}>
                <button
                  type="button"
                  onMouseEnter={() => setActiveIndex(index)}
                  onMouseLeave={() => setActiveIndex(null)}
                  onFocus={() => setActiveIndex(index)}
                  onBlur={() => setActiveIndex(null)}
                  onClick={() => openInventory(slice.status)}
                  className="flex w-full items-center gap-2.5 rounded-md px-2 py-1.5 text-left transition-colors hover:bg-[#FAFAFB] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F54E1E]/40"
                >
                  <span
                    aria-hidden="true"
                    className="size-2 shrink-0 rounded-full"
                    style={{ backgroundColor: slice.color }}
                  />

                  <span className="min-w-0 flex-1 truncate text-[12px] leading-4 text-[#1D1D1F]">
                    {slice.label}
                  </span>

                  <span className="shrink-0 text-[12px] font-semibold leading-4 tabular-nums text-[#0F172A]">
                    {slice.value}
                  </span>

                  <span className="w-9 shrink-0 text-right text-[11px] leading-4 tabular-nums text-[#6E6E73]">
                    {Math.round((slice.value / total) * 100)}%
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </section>
  );
}
