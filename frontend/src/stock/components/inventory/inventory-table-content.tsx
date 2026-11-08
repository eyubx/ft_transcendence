import {
  flexRender,
  type Table as TableInstance,
} from "@tanstack/react-table";

import { Button } from "@/app/components/ui/button";
import {
  TableBody,
  TableCell,
  TableRow,
} from "@/app/components/ui/table";
import { InventoryTableSkeleton } from "@/stock/components/inventory/inventory-table-skeleton";
import type { Ingredient } from "@/stock/types/inventory";

type InventoryTableContentProps = {
  table: TableInstance<Ingredient>;
  pageSize: number;
  isLoading: boolean;
  isError: boolean;
  hasFilters: boolean;
  onRetry: () => void;
};

export function InventoryTableContent({
  table, pageSize, isLoading, isError, hasFilters, onRetry,
}: InventoryTableContentProps) {
  const rows = table.getRowModel().rows;
  const columnCount = table.getVisibleLeafColumns().length;

  if (isLoading) {
    return <InventoryTableSkeleton rowCount={Math.min(pageSize, 10)} columnCount={columnCount} />;
  }

  if (isError) {
    return (
      <TableBody>
        <TableRow>
          <TableCell colSpan={columnCount} className="h-36 text-center">
            <div role="alert" className="flex flex-col items-center gap-3">
              <p className="text-sm font-medium text-red-800">Could not load ingredients.</p>
              <Button type="button" variant="outline" className="h-10" onClick={onRetry}>Try again</Button>
            </div>
          </TableCell>
        </TableRow>
      </TableBody>
    );
  }

  if (rows.length === 0) {
    return (
      <TableBody>
        <TableRow>
          <TableCell colSpan={columnCount} className="h-36 text-center">
            <p className="text-sm font-medium text-[#0F172A]">
              {hasFilters ? "No ingredients match these filters." : "No ingredients recorded yet."}
            </p>
            {hasFilters && <p className="mt-1 text-xs text-[#94A3B8]">Try changing your search or stock status.</p>}
          </TableCell>
        </TableRow>
      </TableBody>
    );
  }

  return (
    <TableBody>
      {rows.map((row) => (
        <TableRow key={row.id} className="border-b border-[#F1F5F9] transition-colors hover:bg-[#FAFBFC]">
          {row.getVisibleCells().map((cell) => (
            <TableCell key={cell.id} className="whitespace-nowrap px-5 py-4">
              {flexRender(cell.column.columnDef.cell, cell.getContext())}
            </TableCell>
          ))}
        </TableRow>
      ))}
    </TableBody>
  );
}
