import { Outlet, useNavigate } from "react-router";

import {
  SidebarInset,
  SidebarProvider,
} from "@/app/components/ui/sidebar";
import { useAuthStore } from "@/accounts/authStore";

import { StockSidebar } from "@/stock/components/sidebar/sidebar";

export default function StockLayout() {
  const navigate = useNavigate();
  const user = useAuthStore((state) => state.user);
  const logout = useAuthStore((state) => state.logout);

  const userName =
    [user?.firstName, user?.lastName].filter(Boolean).join(" ").trim() ||
    (user?.username ?? "");

  const handleLogout = async () => {
    try {
      await logout();
    } catch {
      // The store clears the session even when the request fails.
    }
    navigate("/accounts/switch", { replace: true });
  };

  return (
    <SidebarProvider className="min-h-svh bg-[#F8FAFC]">
      <StockSidebar
        user={{
          name: userName,
          email: user?.email ?? "",
        }}
        onLogout={() => void handleLogout()}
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
              px-6
              py-6

              sm:px-7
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
