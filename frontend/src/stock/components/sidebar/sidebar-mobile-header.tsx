import { Menu, X } from "lucide-react";
import { Link } from "react-router";

import { useSidebar } from "@/app/components/ui/sidebar";

import { SidebarBrand } from "./sidebar-brand";

export function SidebarMobileHeader() {
  const { openMobile, toggleSidebar } = useSidebar();

  return (
    <header
      className="
        relative
        z-[60]
        flex
        h-(--stock-mobile-nav-offset)
        shrink-0
        items-center
        gap-3
        bg-stock-surface
        px-6
        md:hidden
      "
    >
      <Link
        to="/stock/dashboard"
        aria-label="Ordex Stock Manager — dashboard"
        className="flex min-w-0 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-stock-accent/70"
      >
        <SidebarBrand />
      </Link>

      <button
        type="button"
        onClick={toggleSidebar}
        aria-label={openMobile ? "Close navigation" : "Open navigation"}
        aria-expanded={openMobile}
        aria-haspopup="dialog"
        aria-controls="stock-sidebar-navigation"
        className="
          ml-auto
          flex
          size-9
          shrink-0
          items-center
          justify-center
          rounded-md
          bg-stock-raised
          text-stock-muted
          transition-colors
          duration-150
          hover:bg-stock-hover
          hover:text-stock-fg
          active:scale-95
          focus-visible:outline-none
          focus-visible:ring-2
          focus-visible:ring-stock-accent/70
        "
      >
        {openMobile ? (
          <X aria-hidden="true" className="size-[18px] stroke-[1.75]" />
        ) : (
          <Menu aria-hidden="true" className="size-[18px] stroke-[1.75]" />
        )}
      </button>
    </header>
  );
}
