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
        flex flex-1 flex-col
        overflow-y-auto
        py-7
        [scrollbar-width:none]
        [&::-webkit-scrollbar]:hidden
      "
    >
      <SidebarGroup>
        <SidebarGroupLabel>
          Workspace
        </SidebarGroupLabel>

        <SidebarGroupContent>
          <SidebarMenu>
            {workspaceItems.map((item) => (
              <SidebarMenuItem key={item.url}>
                <SidebarNavItem item={item} />
              </SidebarMenuItem>
            ))}
          </SidebarMenu>
        </SidebarGroupContent>
      </SidebarGroup>

      <SidebarGroup className="mt-8">
        <SidebarGroupLabel>
          System
        </SidebarGroupLabel>

        <SidebarGroupContent>
          <SidebarMenu>
            {systemItems.map((item) => (
              <SidebarMenuItem key={item.url}>
                <SidebarNavItem item={item} />
              </SidebarMenuItem>
            ))}
          </SidebarMenu>
        </SidebarGroupContent>
      </SidebarGroup>
    </nav>
  );
}