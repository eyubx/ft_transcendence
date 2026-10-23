import { Settings } from "lucide-react";

interface SidebarUserProps {
  isOpen: boolean;
}

export default function SidebarUser({
  isOpen,
}: SidebarUserProps) {
  return (
    <div className="shrink-0 border-t border-white/[0.06] p-3">
      {isOpen ? (
        <div className="flex w-full items-center gap-3 rounded-xl px-2">
          <div
            className="
              flex h-9 w-9 shrink-0
              items-center justify-center
              rounded-lg
              bg-[#f97316]
              text-[10px]
              font-semibold
              tracking-[0.04em]
              text-white
              ring-1 ring-white/[0.08]
            "
          >
            MA
          </div>

          <div className="min-w-0 flex-1">
            <div className="truncate text-xs font-semibold text-[#e5e5e5]">
              Msaq Amine
            </div>

            <div className="mt-0.5 truncate text-[10px] text-[#707070]">
              Administrator
            </div>
          </div>

          <button
            type="button"
            aria-label="Settings"
            title="Settings"
            className="
              flex h-9 w-9 shrink-0
              items-center justify-center
              rounded-lg
              text-[#777]
              transition-colors
              hover:bg-white/[0.06]
              hover:text-white
              focus-visible:outline-none
              focus-visible:ring-2
              focus-visible:ring-orange-500/50
            "
          >
            <Settings
              className="h-[17px] w-[17px]"
              strokeWidth={1.7}
            />
          </button>
        </div>
      ) : (
        <div className="flex w-full justify-center">
          <button
            type="button"
            title="Msaq Amine"
            aria-label="Msaq Amine"
            className="
              flex h-9 w-9
              items-center justify-center
              rounded-lg
              bg-[#f97316]
              text-[10px]
              font-semibold
              text-white
              ring-1 ring-white/[0.08]
              transition-colors
              hover:bg-[#ea580c]
              focus-visible:outline-none
              focus-visible:ring-2
              focus-visible:ring-orange-500/50
            "
          >
            MA
          </button>
        </div>
      )}
    </div>
  );
}
