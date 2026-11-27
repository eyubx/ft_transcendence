import { Banknote, ChefHat, ClipboardList, ReceiptText } from "lucide-react";

import { useAuthStore } from "@/accounts/authStore";
import {
  StockStatsGrid,
  type StockStatItem,
} from "@/stock/components/common/stock-stats-grid";
import { useDashboardStats } from "@/stock/hooks/use-dashboard-stats";
import { formatPrice } from "@/stock/utils/formatters";

function getGreeting(name?: string) {
  const hour = new Date().getHours();

  if (hour < 12) {
    return {
      title: "Good Morning",
      name,
    };
  }

  if (hour < 16) {
    return {
      title: "Good Afternoon",
      name,
    };
  }

  return {
    title: "Good Evening",
    name,
  };
}

export function DashboardStats() {
  const { data, isLoading, isError } = useDashboardStats();
  const isUnavailable = isError && !data;

  const firstName = useAuthStore((state) => state.user?.firstName);
  const username = useAuthStore((state) => state.user?.username);
  const name = firstName || username;
  const greeting = getGreeting(name);

  const stats: StockStatItem[] = [
    {
      label: "Sales Today",
      value: formatPrice(data?.todaySales ?? 0),
      description: "Total sales for today",
      icon: Banknote,
      iconClass: "bg-emerald-500/10 text-emerald-600",
      statusClass: "bg-emerald-500 text-white",
    },
    {
      label: "Today Orders",
      value: data?.todayOrders ?? 0,
      description: "Orders paid since midnight",
      icon: ReceiptText,
      iconClass: "bg-blue-500/10 text-blue-600",
      statusClass: "bg-blue-500 text-white",
    },
    {
      label: "Live Orders",
      value: data?.activeOrders ?? 0,
      description: "Orders currently being prepared",
      icon: ChefHat,
      iconClass: "bg-orange-500/10 text-orange-600",
      statusClass: "bg-orange-500 text-white",
    },
    {
      label: "Pending Orders",
      value: data?.preparingOrders ?? 0,
      description: "Orders waiting to be prepared",
      icon: ClipboardList,
      iconClass: "bg-violet-500/10 text-violet-600",
      statusClass: "bg-violet-500 text-white",
    },
  ];

  return (
    <section className="rounded-md bg-gradient-to-r from-[#F54E1E] via-[#F86A2B] to-[#FB8C4D] px-4 py-5 sm:px-8 sm:py-7">
      <header>
        <h2 className="flex items-center gap-1 text-xl font-semibold tracking-[-0.02em] text-white sm:text-3xl">
          {greeting.title}
          {greeting.name ? (
            <span className="font-light italic">@{greeting.name}</span>
          ) : null}
          !
        </h2>
        <p className="mt-0.5 text-[11px] font-regular text-white/70 sm:text-xs">
          Here&apos;s what&apos;s happening in your restaurant today.
        </p>
      </header>

      <div className="mt-7">
        <StockStatsGrid
          stats={stats}
          isLoading={isLoading}
          isUnavailable={isUnavailable}
          desktopColumns={4}
        />
      </div>
    </section>
  );
}
