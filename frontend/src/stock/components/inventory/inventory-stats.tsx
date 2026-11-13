import { AlertTriangle, CircleAlert, Package, XCircle } from "lucide-react";

import {
  StockStatsGrid,
  type StockStatItem,
} from "@/stock/components/common/stock-stats-grid";
import { useInventoryStats } from "@/stock/hooks/use-inventory-stats";

export default function InventoryStats() {
  const { data, isLoading, isError } = useInventoryStats();

  const stats: StockStatItem[] = [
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
    <StockStatsGrid
      stats={stats}
      isLoading={isLoading}
      isUnavailable={isError && !data}
      desktopColumns={4}
    />
  );
}
