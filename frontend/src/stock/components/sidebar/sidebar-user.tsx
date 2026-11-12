import { LogOut } from "lucide-react";
import { Link } from "react-router";

import { cn } from "cn";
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
    <div
      className="
        flex
        min-h-[58px]
        items-center
        gap-3
        rounded-full
        px-2
        py-2
        transition-colors
        duration-150
        hover:bg-[#111111]
        group-data-[collapsible=icon]:min-h-0
        group-data-[collapsible=icon]:justify-center
        group-data-[collapsible=icon]:gap-0
        group-data-[collapsible=icon]:px-0
      "
    >
      <div
        aria-hidden="true"
        className="
          flex
          size-[34px]
          shrink-0
          items-center
          justify-center
          rounded-full
          bg-[#F54E1E]
          text-[10px]
          font-bold
          tracking-[0.02em]
          text-white
          group-data-[collapsible=icon]:size-[40px]
          group-data-[collapsible=icon]:rounded-full
          transition-all
          duration-100
        "
      >
        {getInitials(user.name)}
      </div>

      <div
        className="
          min-w-0
          flex-1
          group-data-[collapsible=icon]:hidden
        "
      >
        <Link to="/profile" className="block">
          <p
            className="
              truncate
              text-[12px]
              font-medium
            leading-[17px]
            text-white
          "
        >
          {user.name}
        </p>

        <p
          className="
            truncate
            text-[10px]
            leading-[15px]
            text-[#6E6E73]
          "
        >
          {user.email}
        </p>
        </Link>
      </div>

      <button
        type="button"
        onClick={onLogout}
        aria-label="Log out"
        className={cn(
          "flex size-8 shrink-0 items-center justify-center",
          "rounded-[8px]",
          "text-[#6E6E73]",
          "transition-all duration-150",
          "hover:bg-[#1C1C1E] hover:text-white",
          "active:scale-95",
          "focus:outline-none",
          "focus-visible:ring-2",
          "focus-visible:ring-[#F54E1E]/70",
          "focus-visible:ring-offset-1",
          "focus-visible:ring-offset-black",
          "group-data-[collapsible=icon]:hidden",
        )}
      >
        <LogOut
          aria-hidden="true"
          className="size-[15px] stroke-[1.8]"
        />
      </button>
    </div>
  );
}