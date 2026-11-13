import {
  ArrowLeftRight,
  FilePenLine,
  LayoutGrid,
  Package,
} from "lucide-react";

import type { SidebarItem } from "../types/sidebar";

export const workspaceItems: SidebarItem[] = [
  {
    title: "Dashboard",
    url: "/stock/dashboard",
    icon: LayoutGrid,
  },
  {
    title: "Inventory",
    url: "/stock/inventory",
    icon: Package,
  },
  {
    title: "Stock Movements",
    url: "/stock/movements",
    icon: ArrowLeftRight,
  },
  {
    title: "Reports & Analytics",
    url: "/stock/analytics",
    icon: FilePenLine,
  },
];
