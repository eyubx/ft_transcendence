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
    statusClass: "bg-white/15 text-white",
  },
  {
    label: "Purchases",
    value: stats?.purchases ?? 0,
    description: "Purchase records",
    icon: ShoppingCart,
    iconClass: "bg-emerald-500/10 text-emerald-600",
    statusClass: "bg-emerald-500 text-white",
  },
  {
    label: "Usage",
    value: stats?.usage ?? 0,
    description: "Usage records",
    icon: Utensils,
    iconClass: "bg-blue-500/10 text-blue-600",
    statusClass: "bg-blue-500 text-white",
  },
  {
    label: "Waste",
    value: stats?.waste ?? 0,
    description: "Waste records",
    icon: Trash2,
    iconClass: "bg-rose-500/10 text-rose-600",
    statusClass: "bg-rose-500 text-white",
  },
  {
    label: "Adjustments",
    value: stats?.adjustments ?? 0,
    description: "Adjustment records",
    icon: ArrowLeftRight,
    iconClass: "bg-violet-500/10 text-violet-600",
    statusClass: "bg-violet-500 text-white",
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
