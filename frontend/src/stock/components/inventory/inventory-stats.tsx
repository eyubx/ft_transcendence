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
    statusClass: "bg-white/15 text-white",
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
    iconClass: "bg-amber-500/10 text-amber-600",
    statusClass: "bg-amber-500 text-white",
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
    iconClass: "bg-rose-500/10 text-rose-600",
    statusClass: "bg-rose-500 text-white",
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
    iconClass: "bg-violet-500/10 text-violet-600",
    statusClass: "bg-violet-500 text-white",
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
