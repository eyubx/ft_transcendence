import { Outlet } from "react-router";
import { useAuthStore } from "@/accounts/authStore"
import {
  SidebarInset,
  SidebarProvider,
} from "@/app/components/ui/sidebar";

import { StockSidebar } from "@/stock/components/sidebar/sidebar";

export default function StockLayout() {
    const { logout, user} = useAuthStore.getState()
  return (
    <SidebarProvider className="min-h-svh bg-[#F8FAFC]">
      <StockSidebar
        user={{
          name: user?.username || "",
          email: user?.email || "",
        }}
        onLogout={logout}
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
          <div
            className="
              min-h-full
              w-full
              px-4
              py-6

              sm:px-6
              sm:py-7

              lg:px-8
              lg:py-8

              xl:px-10
              xl:py-9

              2xl:px-12
              2xl:py-10
            "
          >
            <div
              className="
                mx-auto
                w-full
                max-w-[1600px]
              "
            >
              <Outlet />
            </div>
          </div>
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}