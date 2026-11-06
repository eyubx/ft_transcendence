import {
  ArrowLeftRight,
  FilePenLine,
  LayoutGrid,
  Package,
  Settings,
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

export const systemItems: SidebarItem[] = [
  {
    title: "Settings",
    url: "/stock/settings",
    icon: Settings,
  },
];