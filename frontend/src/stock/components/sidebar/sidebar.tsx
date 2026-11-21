import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarTrigger,
} from "@/app/components/ui/sidebar";
import { cn } from "cn";

import type { SidebarUser } from "@/stock/types/sidebar";

import { SidebarBrand } from "./sidebar-brand";
import { SidebarNavigation } from "./sidebar-navigation";
import { SidebarUser as SidebarUserFooter } from "./sidebar-user";

type Props = {
  user: SidebarUser;
  onLogout: () => void;
};

export function StockSidebar({ user, onLogout }: Props) {
  return (
    <Sidebar collapsible="icon" className="bg-stock-surface text-stock-fg">
      <SidebarHeader
        className="
          hidden
          h-40
          shrink-0
          justify-center
          bg-stock-surface
          px-4
          md:flex
          group-data-[collapsible=icon]:px-2
        "
      >
        <div className="flex w-full items-center gap-2">
          <SidebarBrand className="group-data-[collapsible=icon]:hidden" />

          <SidebarTrigger
            aria-label="Toggle sidebar"
            className={cn(
              "ml-auto size-8 rounded-md text-stock-subtle",
              "transition-colors duration-150",
              "hover:bg-stock-hover hover:text-stock-fg",
              "active:scale-95",
              "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-stock-accent/70",
              "group-data-[collapsible=icon]:mx-auto group-data-[collapsible=icon]:size-9",
            )}
          />
        </div>
      </SidebarHeader>

      <SidebarContent className="bg-stock-surface">
        <SidebarNavigation />
      </SidebarContent>

      <SidebarFooter
        className="
          shrink-0
          bg-stock-surface
          p-3
          group-data-[collapsible=icon]:p-2
        "
      >
        <SidebarUserFooter user={user} onLogout={onLogout} />
      </SidebarFooter>
    </Sidebar>
  );
}
