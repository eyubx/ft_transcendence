import { LogOut } from "lucide-react";
import { Link } from "react-router";

import type { SidebarUser } from "@/stock/types/sidebar";

type Props = {
  user: SidebarUser;
  onLogout: () => void;
};

function getInitials(name: string) {
  const initials = name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");

  return initials || "?";
}

function formatRole(role: string) {
  if (!role) return "Member";

  return role.charAt(0) + role.slice(1).toLowerCase();
}

export function SidebarUser({ user, onLogout }: Props) {
  return (
    <div
      className="
        flex
        min-h-[58px]
        items-center
        gap-3
        rounded-md
        px-2
        py-2
        transition-colors
        duration-150
        group-data-[collapsible=icon]:justify-center
        group-data-[collapsible=icon]:gap-0
        group-data-[collapsible=icon]:px-0
      "
    >
      <Link
        to="/profile"
        aria-label="View profile"
        aria-hidden="true"
        className="
          flex
          size-[34px]
          shrink-0
          items-center
          justify-center
          rounded-full
          bg-stock-accent
          text-xs
          font-semibold
          tracking-[0.02em]
          text-stock-fg
          group-data-[collapsible=icon]:size-10
        "
      >
        {getInitials(user.name)}
      </Link>

      <Link
        to="/profile"
        className="
          min-w-0
          flex-1
          rounded-md
          focus-visible:outline-none
          focus-visible:ring-2
          focus-visible:ring-stock-accent/70
          group-data-[collapsible=icon]:hidden
        "
      >
        <p className="truncate text-xs font-medium leading-[17px] text-stock-fg">
          {user.name || "Unknown user"}
        </p>

        <p className="truncate text-[0.625rem] leading-[15px] text-stock-subtle">
          {formatRole(user.role)}
        </p>
      </Link>

      <button
        type="button"
        onClick={onLogout}
        aria-label={`Log out ${user.name || "user"}`}
        className="
          flex
          size-8
          shrink-0
          items-center
          justify-center
          rounded-md
          text-stock-subtle
          transition-colors
          duration-150
          hover:bg-stock-hover
          hover:text-stock-fg
          active:scale-95
          focus-visible:outline-none
          focus-visible:ring-2
          focus-visible:ring-stock-accent/70
          group-data-[collapsible=icon]:hidden
        "
      >
        <LogOut aria-hidden="true" className="size-4 stroke-[1.75]" />
      </button>
    </div>
  );
}
