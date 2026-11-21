import {
  ArrowLeftRight,
  FilePenLine,
  LayoutGrid,
  Package,
  Users,
} from "lucide-react";

import type { SidebarNavGroup } from "../types/sidebar";

export const stockNavGroups: SidebarNavGroup[] = [
  {
    label: "Workspace",
    items: [
      { label: "Dashboard", href: "/stock/dashboard", icon: LayoutGrid },
      { label: "Inventory", href: "/stock/inventory", icon: Package },
      {
        label: "Stock Movements",
        href: "/stock/movements",
        icon: ArrowLeftRight,
      },
      {
        label: "Products",
        href: "/stock/products",
        icon: FilePenLine,
      },
    ],
  },
  {
    label: "Management",
    items: [{ label: "Users", href: "/stock/users", icon: Users }],
  },
];
