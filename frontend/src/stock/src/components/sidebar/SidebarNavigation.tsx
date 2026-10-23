import { ArrowLeftRight, Boxes, FileText, LayoutDashboard } from "lucide-react";

import SidebarItem from "./SidebarItem";
import { cn } from "cn";

const MAIN_NAV_ELEMENTS = [
  {
    to: "/stock/dashboard",
    label: "Dashboard",
    icon: LayoutDashboard,
  },
  {
    to: "/stock/inventory",
    label: "Inventory",
    icon: Boxes,
  },
  {
    to: "/stock/movements",
    label: "Stock Movements",
    icon: ArrowLeftRight,
  },
  {
    to: "/stock/reports",
    label: "Reports & Analytics",
    icon: FileText,
  },
];

interface SidebarNavigationProps {
  isOpen: boolean;
}

export default function SidebarNavigation({ isOpen }: SidebarNavigationProps) {
  return (
    <nav className="min-h-0 flex-1 overflow-y-auto px-4 pt-6">
      <p
        className={cn(
          "mb-3 px-2 text-[11px] font-medium uppercase tracking-[0.08em] text-white/40",
          !isOpen && "sr-only",
        )}
      >
        Workspace
      </p>

      <div className="space-y-1">
        {MAIN_NAV_ELEMENTS.map((item) => {
          const Icon = item.icon;

          return (
            <SidebarItem
              key={item.to}
              isOpen={isOpen}
              to={item.to}
              label={item.label}
              icon={<Icon className="h-5 w-5" strokeWidth={1.8} />}
            />
          );
        })}
      </div>
    </nav>
  );
}
