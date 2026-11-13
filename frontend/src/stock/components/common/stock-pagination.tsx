import { ChevronLeft, ChevronRight } from "lucide-react";

import { Button } from "@/app/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/app/components/ui/select";

export type StockPaginationProps = {
  page: number;
  pageSize: number;
  totalElements: number;
  onPageChange: (page: number) => void;
  onPageSizeChange: (size: number) => void;
};

const pageSizes = [10, 20, 50, 100];

export function StockPagination({
  page,
  pageSize,
  totalElements,
  onPageChange,
  onPageSizeChange,
}: StockPaginationProps) {
  const pageCount = Math.ceil(totalElements / Math.max(pageSize, 1));

  const start =
    totalElements === 0
      ? 0
      : Math.min(page * pageSize + 1, totalElements);
  const end = Math.min((page + 1) * pageSize, totalElements);

  return (
    <div className="flex flex-col gap-4 border-t border-[#E5E7EB] px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex items-center gap-2">
        <label htmlFor="stock-page-size" className="text-xs text-[#64748B]">
          Rows per page
        </label>
        <Select
          value={String(pageSize)}
          onValueChange={(value) => {
            if (value) onPageSizeChange(Number(value));
          }}
        >
          <SelectTrigger
            id="stock-page-size"
            aria-label="Rows per page"
            className="h-8 w-[75px] rounded-md border-[#E5E7EB] text-xs"
          >
            <SelectValue />
          </SelectTrigger>
          <SelectContent className="rounded-md">
            {pageSizes.map((size) => (
              <SelectItem key={size} value={String(size)}>
                {size}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
      <div className="flex items-center justify-between gap-4 sm:justify-end">
        <span aria-live="polite" className="text-xs tabular-nums text-[#64748B]">
          {start}–{end} of {totalElements}
        </span>
        <div className="flex items-center gap-1">
          <Button
            type="button"
            variant="outline"
            size="icon"
            disabled={page <= 0 || pageCount === 0}
            onClick={() => onPageChange(page - 1)}
            className="size-8 rounded-md border-[#E5E7EB]"
            aria-label="Previous page"
          >
            <ChevronLeft className="size-4" />
          </Button>
          <Button
            type="button"
            variant="outline"
            size="icon"
            disabled={pageCount === 0 || page >= pageCount - 1}
            onClick={() => onPageChange(page + 1)}
            className="size-8 rounded-md border-[#E5E7EB]"
            aria-label="Next page"
          >
            <ChevronRight className="size-4" />
          </Button>
        </div>
      </div>
    </div>
  );
}
