import type { ReactNode } from "react";
import { NavLink } from "react-router-dom";

interface SidebarItemProps {
  icon: ReactNode;
  label: string;
  to: string;
  isOpen: boolean;
}

export default function SidebarItem({
  icon,
  label,
  to,
  isOpen,
}: SidebarItemProps) {
  return (
    <NavLink
      to={to}
      title={!isOpen ? label : undefined}
      aria-label={!isOpen ? label : undefined}
      className={({ isActive }) =>
        [
          "group relative flex w-full items-center",
          "h-11",
          "rounded-[10px]",
          "transition-colors duration-150 ease-out",
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500/50",

          isOpen ? "gap-3 px-3" : "justify-center",

          isActive
            ? "bg-white text-[#181818]"
            : "text-[#9a9a9a] hover:bg-white/[0.055] hover:text-white",
        ].join(" ")
      }
    >
      {({ isActive }) => (
        <>
          {isActive && (
            <span
              className="
                absolute left-0 top-1/2
                h-5 w-[3px]
                -translate-y-1/2
                rounded-r-full
                bg-[#f97316]
              "
            />
          )}

          <span
            className={[
              "flex h-5 w-5 shrink-0 items-center justify-center",
              "transition-transform duration-150",
              !isActive && "group-hover:translate-x-px",
            ].join(" ")}
          >
            {icon}
          </span>

          {isOpen && (
            <span
              className={[
                "min-w-0 truncate text-sm tracking-[-0.1px]",
                isActive ? "font-semibold" : "font-medium",
              ].join(" ")}
            >
              {label}
            </span>
          )}
        </>
      )}
    </NavLink>
  );
}
