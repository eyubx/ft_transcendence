import {
  ArrowLeftRight,
  ChevronLeft,
  ChevronRight,
  FilePenLine,
  LayoutGrid,
  LogOut,
  Package,
  Settings,
  type LucideIcon,
} from "lucide-react";
import { NavLink } from "react-router";
import { useState } from "react";

export type StockUser = {
  name: string;
  email: string;
};

type StockSidebarProps = {
  user: StockUser;
  onLogout: () => void;
};

type NavigationItem = {
  title: string;
  url: string;
  icon: LucideIcon;
};

type SidebarNavItemProps = {
  item: NavigationItem;
  collapsed: boolean;
};

type SidebarSectionProps = {
  title: string;
  items: NavigationItem[];
  collapsed: boolean;
  className?: string;
};

type SidebarUserProps = {
  user: StockUser;
  collapsed: boolean;
  onLogout: () => void;
};

const SIDEBAR_WIDTH = {
  expanded: "w-[248px]",
  collapsed: "w-[72px]",
};

const workspaceNavigation: NavigationItem[] = [
  {
    title: "Dashboard",
    url: "/stock/dashboard",
    icon: LayoutGrid,
  },
  {
    title: "Inventory",
    url: "/stock/inventory",
    icon: Package,
  },
  {
    title: "Stock Movements",
    url: "/stock/movements",
    icon: ArrowLeftRight,
  },
  {
    title: "Reports & Analytics",
    url: "/stock/analytics",
    icon: FilePenLine,
  },
];

const systemNavigation: NavigationItem[] = [
  {
    title: "Settings",
    url: "/stock/settings",
    icon: Settings,
  },
];

const getInitials = (name: string): string =>
  name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");

function SidebarNavItem({ item, collapsed }: SidebarNavItemProps) {
  const Icon = item.icon;

  return (
    <div className="group relative">
      <NavLink
        to={item.url}
        aria-label={collapsed ? item.title : undefined}
        className={({ isActive }) =>
          [
            "flex h-10 w-full items-center rounded-[9px]",
            "text-[13px] font-medium tracking-[-0.005em]",
            "transition-all duration-150 ease-out",
            "focus:outline-none",
            "focus-visible:ring-2",
            "focus-visible:ring-[#F54E1E]/70",
            "active:scale-[0.985]",
            collapsed ? "justify-center px-0" : "gap-3 px-3",
            isActive
              ? "bg-white text-black"
              : "text-[#A1A1A6] hover:bg-[#151515] hover:text-white",
          ].join(" ")
        }
      >
        {({ isActive }) => (
          <>
            <Icon
              aria-hidden="true"
              className={[
                "size-[17px] shrink-0",
                "stroke-[1.8]",
                "transition-colors duration-150",
                isActive
                  ? "text-black"
                  : "text-[#6E6E73] group-hover:text-[#F5F5F7]",
              ].join(" ")}
            />

            {!collapsed && (
              <span className="truncate whitespace-nowrap">{item.title}</span>
            )}
          </>
        )}
      </NavLink>

      {collapsed && (
        <div
          role="tooltip"
          className="
            pointer-events-none
            absolute left-[calc(100%+10px)] top-1/2 z-50
            -translate-y-1/2 translate-x-[-4px]
            whitespace-nowrap
            rounded-[7px]
            border border-white/[0.08]
            bg-[#151515]
            px-2.5 py-1.5
            text-[11px] font-medium
            text-white
            opacity-0
            shadow-[0_8px_30px_rgba(0,0,0,0.45)]
            transition-all duration-150
            group-hover:translate-x-0
            group-hover:opacity-100
          "
        >
          {item.title}
        </div>
      )}
    </div>
  );
}

function SidebarSection({
  title,
  items,
  collapsed,
  className = "",
}: SidebarSectionProps) {
  return (
    <section className={className}>
      {!collapsed && (
        <div
          className="
            mb-2.5 px-3
            text-[10px] font-medium uppercase
            leading-4 tracking-[0.08em]
            text-[#6E6E73]
          "
        >
          {title}
        </div>
      )}

      <div className="space-y-1">
        {items.map((item) => (
          <SidebarNavItem key={item.url} item={item} collapsed={collapsed} />
        ))}
      </div>
    </section>
  );
}

function SidebarUser({ user, collapsed, onLogout }: SidebarUserProps) {
  return (
    <div
      className={[
        "flex min-h-[58px] items-center rounded-[10px]",
        "py-2 transition-colors duration-150",
        "hover:bg-[#111111]",
        collapsed ? "justify-center px-0" : "gap-3 px-2",
      ].join(" ")}
    >
      <div
        aria-hidden="true"
        className="
          flex size-[34px] shrink-0
          items-center justify-center
          rounded-full
          bg-[#F54E1E]
          text-[10px] font-bold
          tracking-[0.02em]
          text-white
        "
      >
        {getInitials(user.name)}
      </div>

      {!collapsed && (
        <>
          <div className="min-w-0 flex-1">
            <p
              className="
                truncate
                text-[12px] font-medium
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
              transition-all duration-150
              hover:bg-[#1C1C1E]
              hover:text-white
              active:scale-95
              focus:outline-none
              focus-visible:ring-2
              focus-visible:ring-[#F54E1E]/70
              focus-visible:ring-offset-1
              focus-visible:ring-offset-black
            "
          >
            <LogOut aria-hidden="true" className="size-[15px] stroke-[1.8]" />
          </button>
        </>
      )}
    </div>
  );
}

export function StockSidebar({ user, onLogout }: StockSidebarProps) {
  const [collapsed, setCollapsed] = useState(false);

  const sidebarWidth = collapsed
    ? SIDEBAR_WIDTH.collapsed
    : SIDEBAR_WIDTH.expanded;

  return (
    <aside
      className={[
        "relative flex h-screen shrink-0 flex-col",
        "overflow-hidden",
        "border-r border-white/[0.07]",
        "bg-black text-white",
        "select-none",
        "transition-[width] duration-300",
        "ease-[cubic-bezier(0.22,1,0.36,1)]",
        sidebarWidth,
      ].join(" ")}
    >
      <header
        className={[
          "flex h-[100px] shrink-0 items-center px-5",
          collapsed ? "justify-center px-3" : "justify-between",
        ].join(" ")}
      >
        {!collapsed && (
          <div className="mt-5 flex min-w-0 flex-col">
            <span
              className="
                whitespace-nowrap
                text-[40px] font-bold
                leading-[18px]
                tracking-[-0.025em]
                text-white
              "
            >
              Orde<span className="font-extralight">x</span>
            </span>

            <span
              className="
                mt-2 whitespace-nowrap
                text-[14px] font-normal
                leading-[18px]
                tracking-[-0.025em]
                text-[#F54E1E]/90
              "
            >
              Stock Manager
            </span>
          </div>
        )}

        <button
          type="button"
          onClick={() => setCollapsed((value) => !value)}
          aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
          className="
            flex size-8 shrink-0
            items-center justify-center
            rounded-[8px]
            border border-white/[0.08]
            bg-[#111111]
            text-[#6E6E73]
            transition-all duration-200
            hover:border-white/[0.14]
            hover:bg-[#1C1C1C]
            hover:text-white
            active:scale-95
            focus:outline-none
            focus-visible:ring-2
            focus-visible:ring-[#F54E1E]/70
          "
        >
          {collapsed ? (
            <ChevronRight
              aria-hidden="true"
              className="size-[16px] stroke-[2]"
            />
          ) : (
            <ChevronLeft
              aria-hidden="true"
              className="size-[16px] stroke-[2]"
            />
          )}
        </button>
      </header>

      <nav
        aria-label="Stock management navigation"
        className="
          flex min-h-0 flex-1
          flex-col overflow-y-auto
          px-3 py-7
          [scrollbar-width:none]
          [&::-webkit-scrollbar]:hidden
        "
      >
        <SidebarSection
          title="Workspace"
          items={workspaceNavigation}
          collapsed={collapsed}
        />

        <SidebarSection
          title="System"
          items={systemNavigation}
          collapsed={collapsed}
          className="mt-8"
        />
      </nav>

      <footer className="shrink-0 border-t border-white/[0.07] p-3">
        <SidebarUser user={user} collapsed={collapsed} onLogout={onLogout} />
      </footer>
    </aside>
  );
}
