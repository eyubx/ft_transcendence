import { NavLink, useMatch } from "react-router";

import {
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/app/components/ui/sidebar";
import { useSidebar } from "@/app/hooks/use-sidebar";
import { TooltipProvider } from "@/app/components/ui/tooltip";
import { cn } from "cn";

import { stockNavGroups } from "@/stock/constants/sidebar";
import type { SidebarNavGroup, SidebarNavItem } from "@/stock/types/sidebar";

type NavItemProps = {
  item: SidebarNavItem;
};

function NavItem({ item }: NavItemProps) {
  const Icon = item.icon;
  const match = useMatch({ path: item.href, end: false });
  const { setOpenMobile } = useSidebar();
  const isActive = match !== null;

  return (
    <SidebarMenuItem className="group-data-[collapsible=icon]:flex group-data-[collapsible=icon]:justify-center">
      <SidebarMenuButton
        render={<NavLink to={item.href} />}
        onClick={() => setOpenMobile(false)}
        isActive={isActive}
        tooltip={item.label}
        className={cn(
          "h-10 gap-3 rounded-md px-3 text-[0.8125rem] font-medium tracking-[-0.005em]",
          "transition-colors duration-150",
          "focus-visible:ring-stock-accent/70",
          "[&_svg]:size-[17px]",
          isActive
            ? "bg-stock-fg font-semibold text-stock-surface hover:bg-stock-fg hover:text-stock-surface"
            : "text-stock-muted hover:bg-stock-hover hover:text-stock-fg",
          "data-active:bg-stock-fg data-active:text-stock-surface data-active:font-semibold",
          "data-active:hover:bg-stock-fg data-active:hover:text-stock-surface",
          "group-data-[collapsible=icon]:mx-auto group-data-[collapsible=icon]:size-10!",
          "group-data-[collapsible=icon]:justify-center group-data-[collapsible=icon]:gap-0",
          "group-data-[collapsible=icon]:px-0",
        )}
      >
        <Icon
          aria-hidden="true"
          className={cn(
            "shrink-0 stroke-[1.75]",
            isActive ? "text-stock-surface" : "text-stock-subtle",
          )}
        />

        <span className="truncate group-data-[collapsible=icon]:hidden">
          {item.label}
        </span>
      </SidebarMenuButton>
    </SidebarMenuItem>
  );
}

type NavGroupProps = {
  group: SidebarNavGroup;
};

function NavGroup({ group }: NavGroupProps) {
  return (
    <SidebarGroup className="gap-2 p-0">
      <SidebarGroupLabel
        className="
          h-auto
          px-3
          text-[0.625rem]
          font-medium
          uppercase
          leading-4
          tracking-[0.08em]
          text-stock-subtle
          group-data-[collapsible=icon]:hidden
        "
      >
        {group.label}
      </SidebarGroupLabel>

      <SidebarGroupContent>
        <SidebarMenu className="gap-1">
          {group.items.map((item) => (
            <NavItem key={item.href} item={item} />
          ))}
        </SidebarMenu>
      </SidebarGroupContent>
    </SidebarGroup>
  );
}

export function SidebarNavigation() {
  return (
    <TooltipProvider>
      <nav
        id="stock-sidebar-navigation"
        aria-label="Stock management"
        className="
          flex
          min-h-0
          flex-1
          flex-col
          gap-7
          overflow-y-auto
          overscroll-contain
          px-3
          py-7
          [scrollbar-width:none]
          [&::-webkit-scrollbar]:hidden
          group-data-[collapsible=icon]:px-1
        "
      >
        {stockNavGroups.map((group) => (
          <NavGroup key={group.label} group={group} />
        ))}
      </nav>
    </TooltipProvider>
  );
}
