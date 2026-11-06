import {
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuItem,
} from "@/app/components/ui/sidebar";

import {
  systemItems,
  workspaceItems,
} from "@/stock/constants/sidebar";

import { SidebarNavItem } from "./sidebar-navItem";

export function SidebarNavigation() {
  return (
    <nav
      aria-label="Stock management navigation"
      className="
        flex
        min-h-0
        flex-1
        flex-col
        overflow-y-auto
        px-3
        py-7
        [scrollbar-width:none]
        [&::-webkit-scrollbar]:hidden
        group-data-[collapsible=icon]:px-0
      "
    >
      <SidebarGroup className="p-0">
        <SidebarGroupLabel
          className="
            mb-2.5
            px-3
            text-[10px]
            font-medium
            uppercase
            leading-4
            tracking-[0.08em]
            text-[#6E6E73]
            group-data-[collapsible=icon]:hidden
          "
        >
          Workspace
        </SidebarGroupLabel>

        <SidebarGroupContent>
          <SidebarMenu className="space-y-1">
            {workspaceItems.map((item) => (
              <SidebarMenuItem
                key={item.url}
                className="
                  group-data-[collapsible=icon]:flex
                  group-data-[collapsible=icon]:justify-center
                "
              >
                <SidebarNavItem item={item} />
              </SidebarMenuItem>
            ))}
          </SidebarMenu>
        </SidebarGroupContent>
      </SidebarGroup>

      <SidebarGroup className="mt-8 p-0">
        <SidebarGroupLabel
          className="
            mb-2.5
            px-3
            text-[10px]
            font-medium
            uppercase
            leading-4
            tracking-[0.08em]
            text-[#6E6E73]
            group-data-[collapsible=icon]:hidden
          "
        >
          System
        </SidebarGroupLabel>

        <SidebarGroupContent>
          <SidebarMenu className="space-y-1">
            {systemItems.map((item) => (
              <SidebarMenuItem
                key={item.url}
                className="
                  group-data-[collapsible=icon]:flex
                  group-data-[collapsible=icon]:justify-center
                "
              >
                <SidebarNavItem item={item} />
              </SidebarMenuItem>
            ))}
          </SidebarMenu>
        </SidebarGroupContent>
      </SidebarGroup>
    </nav>
  );
}