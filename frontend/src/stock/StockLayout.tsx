import { Outlet } from "react-router";

import {
  SidebarInset,
  SidebarProvider,
} from "@/app/components/ui/sidebar";

import { StockSidebar } from "@/stock/components/sidebar/sidebar";

export default function StockLayout() {
  return (
    <SidebarProvider className="min-h-svh bg-[#F8FAFC]">
      <StockSidebar
        user={{
          name: "Msaq Amine",
          email: "msaq40@ordex.ma",
        }}
        onLogout={() => {}}
      />

      <SidebarInset className="relative flex h-svh min-h-0 flex-1 flex-col overflow-hidden bg-[#F8FAFC]">
        <main
          className="
            min-h-0
            flex-1
            overflow-y-auto
            overflow-x-hidden
            overscroll-contain
            scroll-smooth
          "
        >
          <div className="min-h-full">
            <Outlet />
          </div>
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}