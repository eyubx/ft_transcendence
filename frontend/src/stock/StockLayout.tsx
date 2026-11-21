<<<<<<< HEAD
import { useState, type CSSProperties } from "react";
=======
>>>>>>> refs/remotes/origin/stockFinalBranch
import { Outlet, useNavigate } from "react-router";

import {
  SidebarInset,
  SidebarProvider,
} from "@/app/components/ui/sidebar";
import { useAuthStore } from "@/accounts/authStore";

import { StockSidebar } from "@/stock/components/sidebar/sidebar";
import { SidebarMobileHeader } from "@/stock/components/sidebar/sidebar-mobile-header";

const SIDEBAR_STATE_COOKIE = "sidebar_state";

function readSidebarOpen() {
  const stored = document.cookie
    .split("; ")
    .find((entry) => entry.startsWith(`${SIDEBAR_STATE_COOKIE}=`))
    ?.split("=")[1];

  return stored === undefined ? true : stored === "true";
}

export default function StockLayout() {
  const navigate = useNavigate();
  const user = useAuthStore((state) => state.user);
  const logout = useAuthStore((state) => state.logout);
<<<<<<< HEAD
  const [sidebarDefaultOpen] = useState(readSidebarOpen);
=======
>>>>>>> refs/remotes/origin/stockFinalBranch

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
    <SidebarProvider
      defaultOpen={sidebarDefaultOpen}
      className="min-h-svh bg-[#F8FAFC]"
      style={
        {
          "--sidebar-width": "17rem",
          "--sidebar-width-icon": "5rem",
        } as CSSProperties
      }
    >
      <StockSidebar
        user={{
          name: userName,
<<<<<<< HEAD
          role: user?.role ?? "",
=======
          email: user?.email ?? "",
>>>>>>> refs/remotes/origin/stockFinalBranch
        }}
        onLogout={() => void handleLogout()}
      />

      <SidebarInset className="relative flex h-svh min-h-0 flex-1 flex-col overflow-hidden bg-[#F8FAFC]">
        <SidebarMobileHeader />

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
