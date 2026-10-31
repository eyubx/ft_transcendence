import { NavLink } from "react-router";

import type { SidebarItem } from "@/stock/types/sidebar";

type Props = {
  item: SidebarItem;
};

export function SidebarNavItem({ item }: Props) {
  const Icon = item.icon;

  return (
    <NavLink
      to={item.url}
      className={({ isActive }) =>
        [
          "group flex h-10 items-center gap-3 rounded-[9px] px-3",
          "text-[13px] font-medium",
          "transition-colors duration-150",
          "focus:outline-none",
          "focus-visible:ring-2 focus-visible:ring-[#F54E1E]/70",
          isActive
            ? "bg-white text-black"
            : "text-[#A1A1A6] hover:bg-[#151515] hover:text-white",
        ].join(" ")
      }
    >
      {({ isActive }) => (
        <>
          <Icon
            className={[
              "size-[17px] shrink-0 stroke-[1.8]",
              isActive
                ? "text-black"
                : "text-[#6E6E73] group-hover:text-white",
            ].join(" ")}
          />

          <span className="truncate">
            {item.title}
          </span>
        </>
      )}
    </NavLink>
  );
}