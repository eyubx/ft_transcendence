import { useMemo } from "react";

import {
  getCoreRowModel,
  useReactTable,
} from "@tanstack/react-table";

import { Table } from "@/app/components/ui/table";
import { InventoryPagination } from "@/stock/components/inventory/inventory-pagination";
import { InventoryTableContent } from "@/stock/components/inventory/inventory-table-content";
import { InventoryTableHeader } from "@/stock/components/inventory/inventory-table-header";
import { getInventoryColumns } from "@/stock/components/inventory/inventory-columns";
import type { Ingredient } from "@/stock/types/inventory";

type InventoryTableProps = {
  ingredients: Ingredient[];
  totalElements: number;
  isLoading: boolean;
  isError: boolean;
  hasFilters: boolean;
  page: number;
  pageSize: number;
  onPageChange: (page: number) => void;
  onPageSizeChange: (size: number) => void;
  onEdit: (ingredient: Ingredient) => void;
  onArchive: (ingredient: Ingredient) => void;
  onRetry: () => void;
};

export function InventoryTable({
  ingredients,
  totalElements,
  isLoading,
  isError,
  hasFilters,
  page,
  pageSize,
  onPageChange,
  onPageSizeChange,
  onEdit,
  onArchive,
  onRetry,
}: InventoryTableProps) {
  const columns = useMemo(
    () => getInventoryColumns({ onEdit, onArchive }),
    [onEdit, onArchive],
  );
  const table = useReactTable({
    data: ingredients,
    columns,
    getCoreRowModel: getCoreRowModel(),
    getRowId: (row) => String(row.id),
  });
  return (
    <div className="overflow-hidden rounded-xl border border-[#E5E7EB] bg-white">
      {isLoading && <p role="status" className="sr-only">Loading ingredients…</p>}
      <div className="overflow-x-auto">
        <Table aria-busy={isLoading}>
          <InventoryTableHeader table={table} />
          <InventoryTableContent
            table={table}
            pageSize={pageSize}
            isLoading={isLoading}
            isError={isError}
            hasFilters={hasFilters}
            onRetry={onRetry}
          />
        </Table>
      </div>
      <InventoryPagination
        page={page}
        pageSize={pageSize}
        totalElements={totalElements}
        onPageChange={onPageChange}
        onPageSizeChange={onPageSizeChange}
      />
    </div>
  );
}
