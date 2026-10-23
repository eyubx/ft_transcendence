import { useStockUiStore } from "@/stock/src/stores/useStockUiStore";

import SidebarCollapse from "./SidebarCollapse";
import SidebarNavigation from "./SidebarNavigation";
import SidebarUser from "./SidebarUser";
import { cn } from "cn";

export default function StockSidebar() {
  const sidebarCollapsed = useStockUiStore(
    (state) => state.sidebarCollapsed,
  );

  const isOpen = !sidebarCollapsed;

  return (
    <aside
      className={cn(
        "fixed inset-y-0 left-0 z-50",
        "hidden lg:flex",
        "flex-col overflow-hidden",
        "border-r border-white/[0.06]",
        "bg-[#191919]",
        "transition-[width]",
        "duration-300",
        "ease-[cubic-bezier(.4,0,.2,1)]",
        isOpen ? "w-[280px]" : "w-[72px]")}
    >
      <SidebarNavigation isOpen={isOpen} />

      <SidebarUser isOpen={isOpen} />

      <SidebarCollapse isOpen={isOpen} />
    </aside>
  );
}
