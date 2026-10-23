import { Outlet } from "react-router";

import { cn } from "@/app/lib/utils";
import { useStockUiStore } from "@/stock/store/stockSidebarStore";
import { StockSidebar } from "../stock/components/stockSidebar/StockSidebar";

export function StockLayout() {
  const { sidebarCollapsed } = useStockUiStore();

  return (
    <div className="min-h-screen w-full bg-background">
      <StockSidebar />

      <main
        className={cn(
          "min-h-screen transition-[margin] duration-300",
          sidebarCollapsed ? "lg:ml-[72px]" : "lg:ml-[280px]",
        )}
      >
        <Outlet />
      </main>
    </div>
  );
}
