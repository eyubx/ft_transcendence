
import { ListFilter, Search, X } from "lucide-react";

import { Input } from "@/app/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
} from "@/app/components/ui/select";

import { statusOptions } from "@/stock/constants/stockstatus";
import { useInventoryStore } from "@/stock/stores/inventory";
import type { StockStatus } from "@/stock/types/inventory";

type InventoryToolbarProps = {
  totalElements: number;
  isFetching: boolean;
};

export function InventoryToolbar({
  totalElements,
  isFetching,
}: InventoryToolbarProps) {
  const search = useInventoryStore((state) => state.search);
  const status = useInventoryStore((state) => state.status);

  const setSearch = useInventoryStore((state) => state.setSearch);
  const setStatus = useInventoryStore((state) => state.setStatus);

  const selectedStatus = statusOptions.find(
    (option) => option.value === status,
  );

  const handleStatusChange = (value: string) => {
    setStatus(value === "ALL" ? null : (value as StockStatus));
  };

  return (
    <section className="w-full">
      <div
        className="
          flex min-h-[64px] flex-col gap-3
          rounded-xl border border-[#E5E7EB]
          bg-white p-3

          lg:flex-row lg:items-center lg:justify-between
        "
      >
        {/* Search and filters */}
        <div className="flex min-w-0 flex-1 flex-col gap-2 sm:flex-row sm:items-center">

          {/* Search */}
          <div className="relative min-w-0 flex-1 sm:max-w-[360px]">
            <Search
              aria-hidden="true"
              className="
                pointer-events-none absolute left-3 top-1/2
                size-4 -translate-y-1/2
                stroke-[1.8] text-[#94A3B8]
              "
            />

            <Input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search ingredients..."
              aria-label="Search ingredients"
              className="
                h-9 w-full
                rounded-lg border-[#E5E7EB]
                bg-[#F8FAFC]
                pl-9 pr-9
                text-[12px] text-[#0F172A]
                shadow-none
                placeholder:text-[#94A3B8]
                transition-all duration-150
                focus-visible:border-[#F54E1E]
                focus-visible:ring-2
                focus-visible:ring-[#F54E1E]/10
              "
            />

            {search && (
              <button
                type="button"
                onClick={() => setSearch("")}
                aria-label="Clear search"
                className="
                  absolute right-2 top-1/2
                  flex size-6 -translate-y-1/2
                  items-center justify-center
                  rounded-md text-[#94A3B8]
                  transition-all duration-150
                  hover:bg-[#E5E7EB]
                  hover:text-[#0F172A]
                  active:scale-95
                  focus:outline-none
                  focus-visible:ring-2
                  focus-visible:ring-[#F54E1E]/30
                "
              >
                <X className="size-3.5 stroke-[2]" />
              </button>
            )}
          </div>

          {/* Status filter */}
          <Select
            value={status ?? "ALL"}
            onValueChange={handleStatusChange}
          >
            <SelectTrigger
              aria-label="Filter ingredients by stock status"
              className="
                h-9 w-full shrink-0 sm:w-[175px]
                rounded-lg border-[#E5E7EB]
                bg-white px-3
                text-[12px] font-medium text-[#475569]
                shadow-none
                transition-all duration-150
                hover:bg-[#F8FAFC]
                focus:ring-2
                focus:ring-[#F54E1E]/10
                focus:ring-offset-0
              "
            >
              <ListFilter className="size-4 shrink-0 text-[#64748B]" />
              <span className="flex-1 truncate text-left">
                {selectedStatus?.label ?? "All statuses"}
              </span>
            </SelectTrigger>

            <SelectContent
              align="start"
              className="
                min-w-[175px]
                rounded-lg border-[#E5E7EB]
                bg-white p-1
                shadow-[0_10px_30px_rgba(15,23,42,0.12)]
              "
            >
              <SelectItem value="ALL" className="text-xs">
                All statuses
              </SelectItem>

              {statusOptions.map((option) => (
                <SelectItem
                  key={option.value}
                  value={option.value}
                  className="text-xs"
                >
                  {option.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Result count */}
        <div
          className="
            flex shrink-0 items-center
            border-t border-[#F1F5F9]
            pt-2
            lg:border-t-0 lg:pt-0
          "
        >
          <div
            className="
              inline-flex h-7 items-center
              rounded-md border border-[#E5E7EB]
              bg-[#F8FAFC] px-2.5
              text-[11px] font-medium text-[#64748B]
            "
          >
            {isFetching ? (
              <span className="flex items-center gap-1.5">
                <span className="size-1.5 animate-pulse rounded-full bg-[#F54E1E]" />
                Updating
              </span>
            ) : (
              <>
                <span className="font-semibold text-[#0F172A]">
                  {totalElements.toLocaleString()}
                </span>

                <span className="ml-1">
                  {totalElements === 1 ? "ingredient" : "ingredients"}
                </span>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}