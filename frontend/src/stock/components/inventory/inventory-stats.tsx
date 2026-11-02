import {
  AlertTriangle,
  CircleAlert,
  Package,
  XCircle,
} from "lucide-react";

import { Card, CardContent } from "@/app/components/ui/card";
import { Skeleton } from "@/app/components/ui/skeleton";

import { useInventoryStats } from "@/stock/hooks/useInventoryStats";

export default function InventoryStats() {
  const { data, isLoading } = useInventoryStats();

  const stats = [
    {
      label: "Total ingredients",
      value: data?.totalIngredients ?? 0,
      description: "Everything you're tracking",
      icon: Package,
      featured: true,
      iconClass: "bg-white/15 text-white",
      statusClass: "bg-white/10 text-white/75",
    },
    {
      label: "Low stock",
      value: data?.lowStock ?? 0,
      description: data?.lowStock
        ? `${data.lowStock} ${
            data.lowStock === 1 ? "item needs" : "items need"
          } attention`
        : "Stock levels look good",
      icon: AlertTriangle,
      iconClass: "bg-blue-50 text-blue-600",
      statusClass: data?.lowStock
        ? "bg-blue-50 text-blue-600"
        : "bg-emerald-50 text-emerald-600",
    },
    {
      label: "Out of stock",
      value: data?.outOfStock ?? 0,
      description: data?.outOfStock
        ? `${data.outOfStock} ${
            data.outOfStock === 1 ? "item is" : "items are"
          } unavailable`
        : "Everything is available",
      icon: XCircle,
      iconClass: "bg-red-50 text-red-600",
      statusClass: data?.outOfStock
        ? "bg-red-50 text-red-600"
        : "bg-emerald-50 text-emerald-600",
    },
    {
      label: "Expired",
      value: data?.expired ?? 0,
      description: data?.expired
        ? `${data.expired} ${
            data.expired === 1 ? "item needs" : "items need"
          } review`
        : "Nothing needs review",
      icon: CircleAlert,
      iconClass: "bg-amber-50 text-amber-600",
      statusClass: data?.expired
        ? "bg-amber-50 text-amber-600"
        : "bg-emerald-50 text-emerald-600",
    },
  ];

  return (
    <section className="mt-6 w-full">
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => {
          const Icon = stat.icon;

          return (
            <Card
              key={stat.label}
              className={`
                h-[128px]
                rounded-md
                !border-0
                !ring-0
                shadow-[0_1px_3px_rgba(15,23,42,0.06)]
                ${
                  stat.featured
                    ? "bg-[#F54E1E]"
                    : "bg-white hover:bg-slate-50"
                }
              `}
            >
              <CardContent className="relative h-full p-4">
                {/* Icon */}
                <div
                  className={`
                    absolute
                    right-4
                    top-4
                    flex
                    size-9
                    items-center
                    justify-center
                    rounded-[9px]
                    ${stat.iconClass}
                  `}
                >
                  <Icon
                    aria-hidden="true"
                    className="size-[17px] stroke-[1.8]"
                  />
                </div>

                {/* Content */}
                <div className="flex h-full flex-col justify-between pr-12">
                  <div>
                    {/* Label */}
                    <p
                      className={`
                        text-[11px]
                        font-medium
                        leading-4
                        ${
                          stat.featured
                            ? "text-white/75"
                            : "text-slate-500"
                        }
                      `}
                    >
                      {stat.label}
                    </p>

                    {/* Number */}
                    {isLoading ? (
                      <Skeleton
                        className={`
                          mt-1.5
                          h-9
                          w-16
                          rounded-md
                          ${
                            stat.featured
                              ? "bg-white/20"
                              : "bg-slate-100"
                          }
                        `}
                      />
                    ) : (
                      <p
                        className={`
                          mt-0.5
                          text-[32px]
                          font-semibold
                          leading-9
                          tracking-[-0.055em]
                          ${
                            stat.featured
                              ? "text-white"
                              : "text-[#0F172A]"
                          }
                        `}
                      >
                        {stat.value.toLocaleString()}
                      </p>
                    )}
                  </div>

                  {/* Status */}
                  {!isLoading && (
                    <div
                      className={`
                        mt-1
                        inline-flex
                        w-fit
                        max-w-full
                        rounded-[6px]
                        px-2
                        py-1
                        text-[9px]
                        font-medium
                        leading-3
                        ${stat.statusClass}
                      `}
                    >
                      <span className="truncate">
                        {stat.description}
                      </span>
                    </div>
                  )}

                  {/* Loading status */}
                  {isLoading && (
                    <Skeleton
                      className={`
                        mt-1
                        h-5
                        w-28
                        rounded-[6px]
                        ${
                          stat.featured
                            ? "bg-white/15"
                            : "bg-slate-100"
                        }
                      `}
                    />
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