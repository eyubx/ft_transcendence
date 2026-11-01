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
      className="
        border-r
        border-white/[0.07]
        bg-black
        text-white
      "
    >
      <SidebarHeader
        className="
          h-[100px]
          shrink-0
          border-b
          border-white/[0.07]
          bg-black
          px-5
          group-data-[collapsible=icon]:px-3
        "
      >
        <div className="flex h-full items-center">
          <div
            className="
              mt-5
              flex
              min-w-0
              flex-col
              group-data-[collapsible=icon]:hidden
            "
          >
            <span
              className="
                whitespace-nowrap
                text-[40px]
                font-bold
                leading-[18px]
                tracking-[-0.025em]
                text-white
              "
            >
              Orde
              <span className="font-extralight">
                x
              </span>
            </span>

            <span
              className="
                mt-2
                whitespace-nowrap
                text-[14px]
                font-normal
                leading-[18px]
                tracking-[-0.025em]
                text-[#F54E1E]/90
              "
            >
              Stock Manager
            </span>
          </div>

          <SidebarTrigger
            className="
              ml-auto
              flex
              size-8
              shrink-0
              items-center
              justify-center
              rounded-[8px]
              border
              border-white/[0.08]
              bg-[#111111]
              text-[#6E6E73]
              transition-all
              duration-200
              hover:border-white/[0.14]
              hover:bg-[#1C1C1C]
              hover:text-white
              active:scale-95
              focus:outline-none
              focus-visible:ring-2
              focus-visible:ring-[#F54E1E]/70
              group-data-[collapsible=icon]:ml-0
              group-data-[collapsible=icon]:size-10
              group-data-[collapsible=icon]:rounded-[10px]
            "
          />
        </div>
      </SidebarHeader>

      <SidebarContent className="bg-black">
        <SidebarNavigation />
      </SidebarContent>

      <SidebarFooter
        className="
          shrink-0
          border-t
          border-white/[0.07]
          bg-black
          p-3
          group-data-[collapsible=icon]:p-2
        "
      >
        <SidebarUserComponent
          user={user}
          onLogout={onLogout}
        />
      </SidebarFooter>
    </Sidebar>
  );
}