import {
  Banknote,
  ChefHat,
  ClipboardList,
  ReceiptText,
} from "lucide-react";

import {
  StockStatsGrid,
  type StockStatItem,
} from "@/stock/components/common/stock-stats-grid";
import { DashboardHealthCard } from "@/stock/components/dashboard/dashboard-health-card";
import { useDashboardStats } from "@/stock/hooks/use-dashboard-stats";
import { formatPrice } from "@/stock/utils/formatters";

export function DashboardStats() {
  const { data, isLoading, isError } = useDashboardStats();
  const isUnavailable = isError && !data;

  const stats: StockStatItem[] = [
    {
      label: "Today sales",
      value: formatPrice(data?.todaySales ?? 0),
      description: `${data?.todayOrders ?? 0} orders paid today`,
      icon: Banknote,
      iconClass: "bg-emerald-50 text-emerald-600",
      statusClass: "bg-emerald-50 text-emerald-600",
    },
    {
      label: "Today orders",
      value: data?.todayOrders ?? 0,
      description: "Orders paid since midnight",
      icon: ReceiptText,
      iconClass: "bg-blue-50 text-blue-600",
      statusClass: "bg-blue-50 text-blue-600",
    },
    {
      label: "Active orders",
      value: data?.activeOrders ?? 0,
      description: "Open across seated sessions",
      icon: ClipboardList,
      iconClass: "bg-amber-50 text-amber-600",
      statusClass: "bg-amber-50 text-amber-600",
    },
    {
      label: "Preparing",
      value: data?.preparingOrders ?? 0,
      description: "Currently in the kitchen",
      icon: ChefHat,
      iconClass: "bg-slate-100 text-slate-600",
      statusClass: "bg-slate-100 text-slate-600",
    },
  ];

  return (
    <section className="space-y-3">
      <DashboardHealthCard
        health={data?.healthStats}
        isLoading={isLoading}
        isUnavailable={isUnavailable}
      />

      <StockStatsGrid
        stats={stats}
        isLoading={isLoading}
        isUnavailable={isUnavailable}
        desktopColumns={4}
      />
    </section>
  );
}
