import {
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

import { useStockUiStore } from "@/stock/src/stores/useStockUiStore";

interface SidebarCollapseProps {
  isOpen: boolean;
}

export default function SidebarCollapse({
  isOpen,
}: SidebarCollapseProps) {
  const toggleSidebar = useStockUiStore(
    (state) => state.toggleSidebar,
  );

  return (
    <div className="shrink-0 border-t border-white/[0.06] p-3">
      <button
        type="button"
        onClick={toggleSidebar}
        title={isOpen ? "Collapse sidebar" : "Expand sidebar"}
        aria-label={isOpen ? "Collapse sidebar" : "Expand sidebar"}
        className="
          flex h-9 w-full
          items-center justify-center
          rounded-lg
          bg-white/[0.055]
          text-[#777]
          transition-colors
          hover:bg-white/[0.08]
          hover:text-white
          focus-visible:outline-none
          focus-visible:ring-2
          focus-visible:ring-orange-500/50
        "
      >
        {isOpen ? (
          <ChevronLeft
            className="h-[18px] w-[18px]"
            strokeWidth={1.8}
          />
        ) : (
          <ChevronRight
            className="h-[18px] w-[18px]"
            strokeWidth={1.8}
          />
        )}
      </button>
    </div>
  );
}
