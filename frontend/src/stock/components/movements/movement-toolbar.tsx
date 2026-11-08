import { ListFilter, Search, X } from "lucide-react";

import { Input } from "@/app/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
} from "@/app/components/ui/select";
import { movementConfig } from "@/stock/constants/movement";
import { useMovementStore } from "@/stock/stores/movement";
import type { MovementType } from "@/stock/types/movement";

type MovementToolbarProps = {
  totalElements: number;
  isFetching: boolean;
};

const movementTypes: MovementType[] = ["PURCHASE", "USAGE", "WASTE", "ADJUSTMENT"];

export function MovementToolbar({ totalElements, isFetching }: MovementToolbarProps) {
  const search = useMovementStore((state) => state.search);
  const movementType = useMovementStore((state) => state.movementType);
  const setSearch = useMovementStore((state) => state.setSearch);
  const setMovementType = useMovementStore((state) => state.setMovementType);
  const resetFilters = useMovementStore((state) => state.resetFilters);
  const selected = movementType ? movementConfig[movementType].label : "All types";

  return (
    <section className="w-full">
      <div className="flex min-h-16 flex-col gap-3 rounded-xl border border-[#E5E7EB] bg-white p-3 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex min-w-0 flex-1 flex-col gap-2 sm:flex-row sm:items-center">
          <div className="relative min-w-0 flex-1 sm:max-w-[360px]">
            <Search aria-hidden="true" className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-[#94A3B8]" />
            <Input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search ingredients..."
              aria-label="Search movements by ingredient"
              className="h-9 w-full rounded-lg border-[#E5E7EB] bg-[#F8FAFC] pl-9 pr-9 text-xs text-[#0F172A] shadow-none placeholder:text-[#94A3B8] focus-visible:border-[#F54E1E] focus-visible:ring-2 focus-visible:ring-[#F54E1E]/10"
            />
            {search && (
              <button type="button" onClick={() => setSearch("")} aria-label="Clear ingredient search" className="absolute right-2 top-1/2 flex size-6 -translate-y-1/2 items-center justify-center rounded-md text-[#94A3B8] hover:bg-[#E5E7EB] hover:text-[#0F172A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F54E1E]/30">
                <X className="size-3.5" />
              </button>
            )}
          </div>
          <Select
            value={movementType ?? "ALL"}
            onValueChange={(value) => setMovementType(!value || value === "ALL" ? null : value as MovementType)}
          >
            <SelectTrigger aria-label="Filter movements by type" className="h-9 w-full shrink-0 rounded-lg border-[#E5E7EB] px-3 text-xs sm:w-[175px]">
              <ListFilter className="size-4 shrink-0 text-[#64748B]" />
              <span className="flex-1 truncate text-left">{selected}</span>
            </SelectTrigger>
            <SelectContent align="start">
              <SelectItem value="ALL" className="text-xs">All types</SelectItem>
              {movementTypes.map((type) => (
                <SelectItem key={type} value={type} className="text-xs">
                  {movementConfig[type].label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          {(search || movementType) && (
            <button type="button" onClick={resetFilters} className="h-9 shrink-0 rounded-lg px-2 text-xs font-medium text-[#64748B] hover:bg-[#F8FAFC] hover:text-[#0F172A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F54E1E]/30">
              Clear filters
            </button>
          )}
        </div>
        <div className="flex shrink-0 items-center border-t border-[#F1F5F9] pt-2 lg:border-t-0 lg:pt-0">
          <div role="status" aria-live="polite" className="inline-flex h-7 items-center rounded-md border border-[#E5E7EB] bg-[#F8FAFC] px-2.5 text-[11px] font-medium text-[#64748B]">
            {isFetching ? (
              <span className="flex items-center gap-1.5"><span className="size-1.5 animate-pulse rounded-full bg-[#F54E1E]" />Updating</span>
            ) : (
              <><span className="font-semibold text-[#0F172A]">{totalElements.toLocaleString()}</span><span className="ml-1">{totalElements === 1 ? "movement" : "movements"}</span></>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
