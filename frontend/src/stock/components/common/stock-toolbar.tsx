import { Search, SlidersHorizontal, X } from "lucide-react";

import { Input } from "@/app/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
} from "@/app/components/ui/select";

export const ALL_FILTER_VALUE = "ALL";

export type StockToolbarOption = {
  value: string;
  label: string;
};

type StockToolbarProps = {
  search: string;
  onSearchChange: (value: string) => void;
  searchPlaceholder: string;
  searchLabel: string;
  clearSearchLabel: string;
  filterValue: string;
  filterLabel: string;
  filterAllLabel: string;
  filterOptions: StockToolbarOption[];
  onFilterChange: (value: string) => void;
  hasFilters: boolean;
  onReset: () => void;
  resultsLabel: string;
  itemNoun: string;
  totalElements: number;
  isFetching: boolean;
};

const DROPDOWN_CLASS =
  "z-50 min-w-[180px] max-h-[280px] overflow-y-auto rounded-md border border-[#E5E7EB] bg-white p-1.5 shadow-[0_8px_24px_rgba(15,23,42,0.10)]";

const OPTION_CLASS =
  "flex h-9 cursor-pointer items-center rounded-md py-0 pl-3 pr-9 text-[13px] font-medium leading-5 text-[#475569] outline-none transition-colors focus:bg-[#F8FAFC] focus:text-[#0F172A] data-[selected]:bg-[#FFF4F0] data-[selected]:text-[#E34419]";

const TRIGGER_CLASS =
  "!h-10 min-w-0 flex-1 rounded-md !border-[#E5E7EB] !bg-[#F8FAFC] px-3 !text-[13px] !font-medium !text-[#475569] shadow-none transition-colors hover:!bg-white focus:!border-[#E5E7EB] focus:!ring-0 focus-visible:!border-[#E5E7EB] focus-visible:!ring-0 focus-visible:!ring-offset-0 data-[state=open]:!border-[#E5E7EB]";

const SEARCH_INPUT_CLASS =
  "h-10 w-full rounded-md border border-[#E5E7EB] bg-[#F8FAFC] pl-10 pr-10 text-[13px] text-[#0F172A] shadow-none placeholder:text-[#94A3B8] transition-colors focus-visible:border-[#F54E1E] focus-visible:bg-white focus-visible:ring-2 focus-visible:ring-[#F54E1E]/10";

export function StockToolbar({
  search,
  onSearchChange,
  searchPlaceholder,
  searchLabel,
  clearSearchLabel,
  filterValue,
  filterLabel,
  filterAllLabel,
  filterOptions,
  onFilterChange,
  hasFilters,
  onReset,
  resultsLabel,
  itemNoun,
  totalElements,
  isFetching,
}: StockToolbarProps) {
  const selectedLabel =
    filterOptions.find((option) => option.value === filterValue)?.label ??
    filterAllLabel;

  return (
    <section className="w-full">
      <div className="w-full rounded-md border border-[#E5E7EB] bg-white p-3 sm:p-4">
        <div className="flex w-full flex-col gap-2.5 sm:flex-row sm:items-center">
          <div className="relative min-w-0 sm:w-[70%] sm:shrink-0">
            <Search
              aria-hidden="true"
              className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-[#94A3B8]"
            />

            <Input
              value={search}
              onChange={(event) => onSearchChange(event.target.value)}
              placeholder={searchPlaceholder}
              aria-label={searchLabel}
              className={SEARCH_INPUT_CLASS}
            />

            {search && (
              <button
                type="button"
                onClick={() => onSearchChange("")}
                aria-label={clearSearchLabel}
                className="absolute right-2.5 top-1/2 flex size-6 -translate-y-1/2 items-center justify-center rounded-md text-[#94A3B8] transition-colors hover:bg-[#E5E7EB] hover:text-[#0F172A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F54E1E]/30"
              >
                <X className="size-3.5" />
              </button>
            )}
          </div>

          <div className="flex min-w-0 flex-1 items-center gap-2">
            <Select
              value={filterValue}
              onValueChange={(value) => {
                if (value) onFilterChange(value);
              }}
            >
              <SelectTrigger aria-label={filterLabel} className={TRIGGER_CLASS}>
                <SlidersHorizontal
                  className="size-4 shrink-0 text-[#94A3B8]"
                  strokeWidth={1.8}
                />

                <span className="flex-1 truncate text-left !text-[13px] !font-medium !leading-5 !text-[#475569]">
                  {selectedLabel}
                </span>
              </SelectTrigger>

              <SelectContent align="start" className={DROPDOWN_CLASS}>
                <SelectItem value={ALL_FILTER_VALUE} className={OPTION_CLASS}>
                  {filterAllLabel}
                </SelectItem>

                {filterOptions.map((option) => (
                  <SelectItem
                    key={option.value}
                    value={option.value}
                    className={OPTION_CLASS}
                  >
                    {option.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            {hasFilters && (
              <button
                type="button"
                onClick={onReset}
                className="inline-flex h-10 shrink-0 items-center gap-1.5 rounded-md px-2.5 text-xs font-medium text-[#64748B] transition-colors hover:bg-[#FFF4F0] hover:text-[#F54E1E] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F54E1E]/30"
              >
                <X className="size-3.5" />
                <span className="hidden md:inline">Clear</span>
              </button>
            )}
          </div>
        </div>

        <div className="mt-3 flex items-center justify-between border-t border-[#F1F5F9] pt-3">
          <span className="text-xs font-medium text-[#64748B]">
            {resultsLabel}
          </span>

          <div
            role="status"
            aria-live="polite"
            className="inline-flex h-7 items-center gap-1.5 rounded-md border border-[#E5E7EB] bg-[#F8FAFC] px-2.5 text-[11px] font-medium text-[#64748B]"
          >
            {isFetching ? (
              <>
                <span className="size-1.5 animate-pulse rounded-md bg-[#F54E1E]" />
                Updating...
              </>
            ) : (
              <>
                <span className="font-semibold tabular-nums text-[#0F172A]">
                  {totalElements.toLocaleString()}
                </span>
                {totalElements === 1 ? itemNoun : `${itemNoun}s`}
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
