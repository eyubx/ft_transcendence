import { Outlet } from "react-router";

import { SidebarInset, SidebarProvider } from "@/app/components/ui/sidebar";
import { StockSidebar } from "@/stock/components/stockSidebar/StockSidebar";

export default function StockLayout() {
  return (
    <SidebarProvider>
      <StockSidebar
        user={{
          name: "Msaq Amine",
          email: "msaq40@ordex.ma",
        }}
        onLogout={null}
      />

      <SidebarInset className="h-svh overflow-hidden bg-background">
        <main className="flex min-h-0 flex-1 flex-col overflow-auto p-6">
          <Outlet />
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}
