import {
  Check,
  ChevronDown,
  ListFilter,
  Search,
  X,
} from "lucide-react";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/app/components/ui/dropdown-menu";
import { Input } from "@/app/components/ui/input";

import { statusOptions } from "@/stock/constants/stockstatus";
import { useDebouncedValue } from "@/stock/hooks/useDebouncedValue";
import { useInventory } from "@/stock/hooks/useInventory";
import { useInventoryStore } from "@/stock/stores/inventory";

const menuItemClass = `
  flex h-9 cursor-pointer items-center rounded-md
  px-2.5 text-[12px] font-medium text-[#475569]
  outline-none focus:bg-[#F8FAFC] focus:text-[#0F172A]
`;

function StatusItem({
  label,
  selected,
  onClick,
}: {
  label: string;
  selected: boolean;
  onClick: () => void;
}) {
  return (
    <DropdownMenuItem onClick={onClick} className={menuItemClass}>
      <span className="flex-1">{label}</span>

      {selected && (
        <Check
          aria-hidden="true"
          className="size-3.5 text-[#F54E1E]"
        />
      )}
    </DropdownMenuItem>
  );
}

export function InventoryToolbar() {
  const {
    search,
    status,
    page,
    pageSize,
    setSearch,
    setStatus,
  } = useInventoryStore();

  const debouncedSearch = useDebouncedValue(search, 400);
  const trimmedSearch = debouncedSearch.trim();

  const queryParams = {
    page,
    size: pageSize,
    ...(trimmedSearch && { search: trimmedSearch }),
    ...(status && { status }),
    sortBy: "name",
    direction: "asc" as const,
  };

  const { data, isFetching } = useInventory(queryParams);

  const totalElements = data?.page.totalElements ?? 0;

  const selectedStatus = statusOptions.find(
    (option) => option.value === status,
  );

  return (
    <section className="w-full">
      <div
        className="
          flex flex-col gap-3 rounded-lg border border-[#E5E7EB]
          bg-white p-3 shadow-[0_1px_3px_rgba(15,23,42,0.04)]
          lg:flex-row lg:items-center lg:justify-between
        "
      >
        {/* Filters */}
        <div className="flex min-w-0 flex-1 flex-col gap-2 sm:flex-row sm:items-center">
          {/* Search */}
          <div className="relative min-w-0 flex-1 sm:max-w-[360px]">
            <Search
              aria-hidden="true"
              className="
                pointer-events-none absolute left-3 top-1/2
                size-4 -translate-y-1/2 stroke-[1.8] text-[#94A3B8]
              "
            />

            <Input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search ingredients..."
              aria-label="Search ingredients"
              className="
                h-9 rounded-lg border-[#E5E7EB] bg-[#F8FAFC]
                pl-9 pr-9 text-[12px] text-[#0F172A] shadow-none
                placeholder:text-[#94A3B8]
                focus-visible:border-[#F54E1E]
                focus-visible:ring-2 focus-visible:ring-[#F54E1E]/10
              "
            />

            {search && (
              <button
                type="button"
                onClick={() => setSearch("")}
                aria-label="Clear search"
                className="
                  absolute right-2 top-1/2 flex size-6
                  -translate-y-1/2 items-center justify-center
                  rounded-lg text-[#94A3B8]
                  hover:bg-[#E5E7EB] hover:text-[#0F172A]
                  focus:outline-none
                  focus-visible:ring-2 focus-visible:ring-[#F54E1E]/30
                "
              >
                <X className="size-3.5 stroke-[2]" />
              </button>
            )}
          </div>

          {/* Status */}
          <DropdownMenu>
            <DropdownMenuTrigger
              type="button"
              className="
                inline-flex h-9 shrink-0 items-center justify-center
                gap-2 rounded-lg border border-[#E5E7EB]
                bg-white px-3 text-[12px] font-medium text-[#475569]
                outline-none transition-colors
                hover:bg-[#F8FAFC] hover:text-[#0F172A]
                focus-visible:border-[#F54E1E]
                focus-visible:ring-2 focus-visible:ring-[#F54E1E]/10
                data-[state=open]:border-[#F54E1E]
                data-[state=open]:ring-2
                data-[state=open]:ring-[#F54E1E]/10
              "
            >
              <ListFilter className="size-[15px] stroke-[1.8]" />

              <span>{selectedStatus?.label ?? "Status"}</span>

              <ChevronDown className="size-3.5 stroke-[1.8]" />
            </DropdownMenuTrigger>

            <DropdownMenuContent
              align="start"
              sideOffset={6}
              className="
                w-[190px] rounded-lg border-[#E5E7EB]
                bg-white p-1
                shadow-[0_10px_30px_rgba(15,23,42,0.12)]
              "
            >
              <StatusItem
                label="All statuses"
                selected={!status}
                onClick={() => setStatus(null)}
              />

              {statusOptions.map((option) => (
                <StatusItem
                  key={option.value}
                  label={option.label}
                  selected={status === option.value}
                  onClick={() => setStatus(option.value)}
                />
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
        </div>

        {/* Result count */}
        <div
          className="
            flex shrink-0 items-center border-t border-[#F1F5F9]
            pt-2 lg:border-0 lg:pt-0
          "
        >
          <p className="text-[11px] text-[#64748B]">
            {isFetching ? (
              "Loading..."
            ) : (
              <>
                <span className="font-medium text-[#0F172A]">
                  {totalElements.toLocaleString()}
                </span>{" "}
                {totalElements === 1 ? "ingredient" : "ingredients"}
              </>
            )}
          </p>
        </div>
      </div>
    </section>
  );
}