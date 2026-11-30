
import { useState, type CSSProperties } from "react";
import { Link, Outlet, useNavigate } from "react-router";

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
  const [sidebarDefaultOpen] = useState(readSidebarOpen);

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
          avatar: user?.avatar ?? "",
          role: user?.role ?? "",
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
              flex
              min-h-full
              w-full
              flex-col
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
            <div className="mx-auto flex w-full max-w-[1600px] flex-1 flex-col">
              <div className="flex-1">
                <Outlet />
              </div>

              <footer className="mt-10 border-t border-neutral-200/80 pt-4">
                <div className="flex flex-col items-center justify-between gap-2 text-[11px] text-neutral-400 sm:flex-row">
                  <p>
                    © {new Date().getFullYear()} Ordex Stock Manager.
                  </p>

                  <div className="flex flex-col items-center justify-between gap-2 text-[11px] text-neutral-400 sm:flex-row">
                    <p><Link to={"/privacy-and-policy"} target="_blank" className="flex gap-2">Privacy Policy</Link></p>
                    <p><Link to={"/terms-of-service"} target="_blank" className="flex gap-2">Terms of Service</Link></p>
                  </div>
                </div>
              </footer>
            </div>
          </div>
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}
