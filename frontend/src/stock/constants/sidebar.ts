import {
  ArrowLeftRight,
  FilePenLine,
  Home,
  LayoutGrid,
  Package,
  Users,
} from "lucide-react";

import type { SidebarItem } from "../types/sidebar";

export const managementItems: SidebarItem[] = [
  { title: "Users", url: "/stock/users", icon: Users },
];

export const workspaceItems: SidebarItem[] = [
  {
    title: "Dashboard",
    url: "/stock/dashboard",
    icon: Home,
  },
  {
    title: "Inventory",
    url: "/stock/inventory",
    icon: LayoutGrid,
  },
  {
    title: "Products",
    url: "/stock/products",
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
