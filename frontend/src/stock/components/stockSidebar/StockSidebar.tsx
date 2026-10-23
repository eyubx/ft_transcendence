import {
  ArrowLeftRight,
  BarChart3,
  Boxes,
  ChevronLeft,
  ChevronRight,
  LayoutDashboard,
} from "lucide-react";
import { NavLink } from "react-router";

import { Button } from "@/app/components/ui/button";
import { cn } from "@/app/lib/utils";
import { useStockUiStore } from "@/stock/store/stockSidebarStore";

const navigationItems = [
  {
    title: "Dashboard",
    path: "/stock/dashboard",
    icon: LayoutDashboard,
  },
  {
    title: "Inventory",
    path: "/stock/inventory",
    icon: Boxes,
  },
  {
    title: "Stock Movements",
    path: "/stock/movements",
    icon: ArrowLeftRight,
  },
  {
    title: "Analytics",
    path: "/stock/analytics",
    icon: BarChart3,
  },
];

export function StockSidebar() {
  const { sidebarCollapsed, toggleSidebar } = useStockUiStore();

  return (
    <aside
      className={cn(
        "fixed left-0 top-0 z-50",
        "hidden h-screen flex-col lg:flex",
        "border-r border-white/[0.06]",
        "bg-[#191919]",
        "transition-[width] duration-300",
        "ease-[cubic-bezier(.4,0,.2,1)]",
        sidebarCollapsed ? "w-[72px]" : "w-[280px]",
      )}
    >
      {/* Header */}
      <div
        className={cn(
          "flex h-16 shrink-0 items-center border-b border-white/[0.06]",
          sidebarCollapsed ? "justify-center px-3" : "justify-between px-5",
        )}
      >
        <Button
          variant="ghost"
          size="icon"
          onClick={toggleSidebar}
          aria-label={sidebarCollapsed ? "Expand sidebar" : "Collapse sidebar"}
          className="
            h-9 w-9
            rounded-lg
            text-white/40
            hover:bg-white/[0.06]
            hover:text-white
            focus-visible:ring-orange-500/50
          "
        >
          {sidebarCollapsed ? (
            <ChevronRight className="size-4" />
          ) : (
            <ChevronLeft className="size-4" />
          )}
        </Button>
      </div>

      {/* Navigation */}
      <nav className="min-h-0 flex-1 overflow-y-auto px-4 pt-6">
        {!sidebarCollapsed && (
          <p className="mb-3 px-2 text-[10px] font-medium uppercase tracking-[0.08em] text-white/35">
            Workspace
          </p>
        )}

        <div className="space-y-1">
          {navigationItems.map((item) => {
            const Icon = item.icon;

            return (
              <NavLink
                key={item.path}
                to={item.path}
                title={sidebarCollapsed ? item.title : undefined}
                aria-label={sidebarCollapsed ? item.title : undefined}
                className={({ isActive }) =>
                  cn(
                    "group relative flex h-11 w-full items-center",
                    "rounded-[10px]",
                    "transition-colors duration-150",
                    "focus-visible:outline-none",
                    "focus-visible:ring-2 focus-visible:ring-orange-500/50",

                    sidebarCollapsed ? "justify-center" : "gap-3 px-3",

                    isActive
                      ? "bg-white text-[#181818]"
                      : "text-[#999999] hover:bg-white/[0.055] hover:text-white",
                  )
                }
              >
                {({ isActive }) => (
                  <>
                    {/* Active indicator */}
                    {isActive && (
                      <span
                        className="
                          absolute left-0 top-1/2
                          h-5 w-[3px]
                          -translate-y-1/2
                          rounded-r-full
                          bg-[#f97316]
                        "
                      />
                    )}

                    {/* Icon */}
                    <span
                      className={cn(
                        "flex h-5 w-5 shrink-0 items-center justify-center",
                        "transition-transform duration-150",
                        !isActive && "group-hover:translate-x-px",
                      )}
                    >
                      <Icon className="size-5" strokeWidth={1.8} />
                    </span>

                    {/* Label */}
                    {!sidebarCollapsed && (
                      <span
                        className={cn(
                          "min-w-0 truncate text-sm",
                          isActive ? "font-semibold" : "font-medium",
                        )}
                      >
                        {item.title}
                      </span>
                    )}
                  </>
                )}
              </NavLink>
            );
          })}
        </div>
      </nav>

      {/* Footer */}
      <div className="shrink-0 border-t border-white/[0.06] p-3">
        {!sidebarCollapsed ? (
          <div className="flex items-center gap-3 px-2">
            <div
              className="
                flex h-9 w-9 shrink-0
                items-center justify-center
                rounded-lg
                bg-[#f97316]
                text-[10px]
                font-semibold
                tracking-[0.04em]
                text-white
              "
            >
              MA
            </div>

            <div className="min-w-0">
              <p className="truncate text-xs font-semibold text-[#e5e5e5]">
                Msaq Amine
              </p>

              <p className="mt-0.5 truncate text-[10px] text-[#707070]">
                Administrator
              </p>
            </div>
          </div>
        ) : (
          <div className="flex justify-center">
            <div
              className="
                flex h-9 w-9
                items-center justify-center
                rounded-lg
                bg-[#f97316]
                text-[10px]
                font-semibold
                text-white
              "
            >
              MA
            </div>
          </div>
        )}
      </div>
    </aside>
  );
}
