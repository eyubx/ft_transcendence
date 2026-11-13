import { ArrowLeftRight, History, ShoppingCart, Trash2, Utensils } from "lucide-react";

import {
  StockStatsGrid,
  type StockStatItem,
} from "@/stock/components/common/stock-stats-grid";
import { useMovementStats } from "@/stock/hooks/use-movement-stats";

export default function MovementStats() {
  const { data: stats, isLoading, isError } = useMovementStats();
  const statCards: StockStatItem[] = [
    {
      label: "Total movements",
      value: stats?.totalMovements ?? 0,
      description: "All movement records",
      icon: History,
      featured: true,
      iconClass: "bg-white/15 text-white",
      statusClass: "bg-white/10 text-white/75",
    },
    {
      label: "Purchases",
      value: stats?.purchases ?? 0,
      description: "Purchase records",
      icon: ShoppingCart,
      iconClass: "bg-emerald-50 text-emerald-600",
      statusClass: "bg-emerald-50 text-emerald-600",
    },
    {
      label: "Usage",
      value: stats?.usage ?? 0,
      description: "Usage records",
      icon: Utensils,
      iconClass: "bg-blue-50 text-blue-600",
      statusClass: "bg-blue-50 text-blue-600",
    },
    {
      label: "Waste",
      value: stats?.waste ?? 0,
      description: "Waste records",
      icon: Trash2,
      iconClass: "bg-red-50 text-red-600",
      statusClass: "bg-red-50 text-red-600",
    },
    {
      label: "Adjustments",
      value: stats?.adjustments ?? 0,
      description: "Adjustment records",
      icon: ArrowLeftRight,
      iconClass: "bg-amber-50 text-amber-600",
      statusClass: "bg-amber-50 text-amber-600",
    },
  ];

  return (
    <StockStatsGrid
      stats={statCards}
      isLoading={isLoading}
      isUnavailable={isError && !stats}
      desktopColumns={5}
    />
  );
}
