import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarTrigger,
} from "@/app/components/ui/sidebar";

import type { SidebarUser } from "@/stock/types/sidebar";

import { SidebarNavigation } from "./sidebar-navigation";
import { SidebarUser as SidebarUserComponent } from "./sidebar-user";

type Props = {
  user: SidebarUser;
  onLogout: () => void;
};

export function StockSidebar({
  user,
  onLogout,
}: Props) {
  return (
    <Sidebar
      collapsible="icon"
      className="border-r border-white/[0.07] bg-black"
    >
      <SidebarHeader className="h-[100px] bg-black px-5">
        <div className="flex h-full items-center justify-between">
          <div className="flex flex-col group-data-[collapsible=icon]:hidden">
            <span
              className="
                text-[40px] font-bold
                leading-[18px]
                tracking-[-0.025em]
                text-white
              "
            >
              Orde<span className="font-extralight">x</span>
            </span>

            <span
              className="
                mt-2
                text-[14px]
                text-[#F54E1E]/90
              "
            >
              Stock Manager
            </span>
          </div>

          <SidebarTrigger
            className="
              ml-auto size-8
              rounded-[8px]
              border border-white/[0.08]
              bg-[#111111]
              text-[#6E6E73]
              hover:bg-[#1C1C1C]
              hover:text-white
            "
          />
        </div>
      </SidebarHeader>

      <SidebarContent className="bg-black">
        <SidebarNavigation />
      </SidebarContent>

      <SidebarFooter className="border-t border-white/[0.07] bg-black p-3">
        <SidebarUserComponent
          user={user}
          onLogout={onLogout}
        />
      </SidebarFooter>
    </Sidebar>
  );
}