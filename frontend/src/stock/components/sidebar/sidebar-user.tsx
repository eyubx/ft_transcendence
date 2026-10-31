import { LogOut } from "lucide-react";

import type { SidebarUser as SidebarUserType } from "@/stock/types/sidebar";

type Props = {
  user: SidebarUserType;
  onLogout: () => void;
};

function getInitials(name: string) {
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");
}

export function SidebarUser({
  user,
  onLogout,
}: Props) {
  return (
    <div className="flex min-h-[58px] items-center gap-3 rounded-[10px] px-2 py-2 hover:bg-[#111111]">
      <div
        className="
          flex size-[34px] shrink-0
          items-center justify-center
          rounded-full
          bg-[#F54E1E]
          text-[10px] font-bold
          text-white
        "
      >
        {getInitials(user.name)}
      </div>

      <div className="min-w-0 flex-1">
        <p className="truncate text-[12px] font-medium text-white">
          {user.name}
        </p>

        <p className="truncate text-[10px] text-[#6E6E73]">
          {user.email}
        </p>
      </div>

      <button
        type="button"
        onClick={onLogout}
        aria-label="Log out"
        className="
          flex size-8 shrink-0
          items-center justify-center
          rounded-[8px]
          text-[#6E6E73]
          transition-colors
          hover:bg-[#1C1C1E]
          hover:text-white
          focus:outline-none
          focus-visible:ring-2
          focus-visible:ring-[#F54E1E]/70
        "
      >
        <LogOut className="size-[15px] stroke-[1.8]" />
      </button>
    </div>
  );
}