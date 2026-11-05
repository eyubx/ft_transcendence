import { NavLink } from "react-router";

import { cn } from "cn";
import type { SidebarItem } from "@/stock/types/sidebar";

type Props = {
  item: SidebarItem;
};

export function SidebarNavItem({ item }: Props) {
  const Icon = item.icon;

  return (
    <NavLink
      to={item.url}
      aria-label={item.title}
      className={({ isActive }) =>
        cn(
          "flex h-10 w-full items-center",
          "gap-3 px-3",
          "rounded-[9px]",
          "text-[13px] font-medium tracking-[-0.005em]",
          "transition-all duration-150 ease-out",
          "focus:outline-none",
          "focus-visible:ring-2",
          "focus-visible:ring-[#F54E1E]/70",
          "active:scale-[0.985]",

          "group-data-[collapsible=icon]:mx-auto",
          "group-data-[collapsible=icon]:w-10",
          "group-data-[collapsible=icon]:justify-center",
          "group-data-[collapsible=icon]:gap-0",
          "group-data-[collapsible=icon]:px-0",

          isActive
            ? "bg-white text-black"
            : "text-[#A1A1A6] hover:bg-[#151515] hover:text-white",
        )
      }
    >
      {({ isActive }) => (
        <>
          <Icon
            aria-hidden="true"
            className={cn(
              "size-[17px] shrink-0",
              "stroke-[1.8]",
              "transition-colors duration-150",
              isActive
                ? "text-black"
                : "text-[#6E6E73]",
            )}
          />

          <span
            className="
              truncate
              whitespace-nowrap
              group-data-[collapsible=icon]:hidden
            "
          >
            {item.title}
          </span>
        </>
      )}
    </NavLink>
  );
}