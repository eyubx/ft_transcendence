import { Outlet } from "react-router-dom";
import { ViewTransition } from "react";

import { useStockUiStore } from "@/stock/src/stores/useStockUiStore";
import StockSidebar from "@/stock/src/components/sidebar/StockSidebar";

export default function StockLayout() {
  const sidebarCollapsed = useStockUiStore(
    (state) => state.sidebarCollapsed,
  );

  return (
    <div className="h-dvh w-full overflow-hidden bg-[#f8fafc]">
      <StockSidebar />

      <ViewTransition>
        <main
          className={[
            "h-dvh min-w-0 overflow-hidden",
            "pt-[64px] lg:pt-0",
            "transition-[margin-left,width]",
            "duration-300 ease-[cubic-bezier(.4,0,.2,1)]",

            sidebarCollapsed
              ? "lg:ml-[72px] lg:w-[calc(100%-72px)]"
              : "lg:ml-[280px] lg:w-[calc(100%-280px)]",
          ].join(" ")}
        >
          <div
            className="
              mx-auto
              flex h-full min-h-0 w-full max-w-[1800px]
              flex-col
              px-4 py-4
              sm:px-5 sm:py-5
              lg:px-8 lg:py-6
              xl:px-10
            "
          >
            <Outlet />
          </div>
        </main>
      </ViewTransition>
    </div>
  );
}
