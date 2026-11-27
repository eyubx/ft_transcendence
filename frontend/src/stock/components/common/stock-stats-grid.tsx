import type { LucideIcon } from "lucide-react";
import type { ReactNode } from "react";

import { Card, CardContent } from "@/app/components/ui/card";
import { Skeleton } from "@/app/components/ui/skeleton";

export type StockStatItem = {
  label: string;
  value: number | string;
  description: string;
  icon: LucideIcon;
  featured?: boolean;
  featuredClass?: string;
  iconClass: string;
  statusClass: string;
};

type StockStatsGridProps = {
  stats: StockStatItem[];
  isLoading: boolean;
  isUnavailable?: boolean;
  desktopColumns: 4 | 5 | 6;
  leading?: ReactNode;
};

export function StockStatsGrid({
  stats,
  isLoading,
  isUnavailable = false,
  desktopColumns,
  leading,
}: StockStatsGridProps) {
  const gridColumns = {
    4: "xl:grid-cols-4",
    5: "xl:grid-cols-5",
    6: "xl:grid-cols-6",
  }[desktopColumns];

  return (
    <section className="w-full">
      <div className={`grid grid-cols-1 gap-3 sm:grid-cols-2 ${gridColumns}`}>
        {leading}
        {stats.map((stat) => {
          const Icon = stat.icon;
          const statusClass =
            isUnavailable && !stat.featured
              ? "bg-red-50 text-red-600"
              : stat.statusClass;
          const featured = stat.featured ?? false;
          const cardClass = featured
            ? (stat.featuredClass ?? "bg-[#F54E1E]")
            : "bg-white";
          const textClass = featured ? "text-white" : "text-[#0F172A]";

          return (
            <Card
              key={stat.label}
              className={`h-[128px] rounded-md border border-[#E5E7EB] !ring-0 ${cardClass}`}
            >
              <CardContent className="relative h-full px-4 py-1">
                <div
                  className={`absolute right-4 top-1 flex size-9 items-center justify-center rounded-md ${stat.iconClass}`}
                >
                  <Icon aria-hidden="true" className="size-[17px] stroke-[1.8]" />
                </div>
                <div className="flex h-full flex-col justify-between pr-12">
                  <div>
                    <p
                      className={`text-[11px] font-medium leading-4 ${featured ? "text-white/75" : "text-slate-500"}`}
                    >
                      {stat.label}
                    </p>
                    {isLoading ? (
                      <Skeleton
                        className={`mt-1.5 h-9 w-16 rounded-md ${featured ? "bg-white/20" : "bg-slate-100"}`}
                      />
                    ) : (
                      <p
                        className={`mt-0.5 text-[32px] font-semibold leading-9 tracking-[-0.055em] ${textClass}`}
                      >
                        {isUnavailable
                          ? "—"
                          : typeof stat.value === "number"
                            ? stat.value.toLocaleString()
                            : stat.value}
                      </p>
                    )}
                  </div>
                  {isLoading ? (
                    <Skeleton
                      className={`mt-1 h-4 min-h-4 w-36 shrink-0 rounded-md ${featured ? "bg-white/15" : "bg-slate-100"}`}
                    />
                  ) : (
                    <div
                      className={`mt-1 inline-flex w-fit max-w-full rounded-md px-2 py-1 text-[9px] font-medium leading-3 ${statusClass}`}
                    >
                      <span className="truncate">
                        {isUnavailable ? "Stats unavailable" : stat.description}
                      </span>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </section>
  );
}
