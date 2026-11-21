import { Button } from "@/app/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/app/components/ui/table";
import { StockPagination } from "@/stock/components/common/stock-pagination";
import { InventoryTableRow } from "@/stock/components/inventory/inventory-table-row";
import { InventoryTableSkeleton } from "@/stock/components/inventory/inventory-table-skeleton";
import type { Ingredient } from "@/stock/types/inventory";

type InventoryTableProps = {
  ingredients: Ingredient[];
  totalElements: number;
  page: number;
  pageSize: number;
  isLoading: boolean;
  isError: boolean;
  hasFilters: boolean;
  onPageChange: (page: number) => void;
  onPageSizeChange: (size: number) => void;
  onEdit: (ingredient: Ingredient) => void;
  onArchive: (ingredient: Ingredient) => void;
  onRetry: () => void;
};

const columns = [
  "Ingredient",
  "Category",
  "Supplier",
  "Quantity",
  "Price",
  "Status",
  "Expiration",
  "Actions",
];

export function InventoryTable({
  ingredients,
  totalElements,
  page,
  pageSize,
  isLoading,
  isError,
  hasFilters,
  onPageChange,
  onPageSizeChange,
  onEdit,
  onArchive,
  onRetry,
}: InventoryTableProps) {
  if (isError) {
    return (
      <section role="alert" className="rounded-md border border-red-200 bg-red-50 px-4 py-8 text-center">
        <p className="text-sm font-medium text-red-800">Could not load ingredients.</p>
        <Button type="button" variant="outline" className="mt-3 h-11 rounded-md border-red-200 bg-white text-red-800 hover:bg-red-100" onClick={onRetry}>Try again</Button>
      </section>
    );
  }

  return (
    <section className="space-y-4">
      <div aria-busy={isLoading} className="overflow-hidden rounded-md border border-[#E5E7EB] bg-white">
        {isLoading && <p role="status" className="sr-only">Loading ingredients…</p>}
        <Table>
          <TableHeader>
            <TableRow className="border-b border-[#E5E7EB] bg-[#F8FAFC] hover:bg-[#F8FAFC]">
              {columns.map((column) => (
                <TableHead
                  key={column}
                  className={`h-11 whitespace-nowrap px-5 text-[10px] font-semibold uppercase tracking-wide text-[#64748B]${column === "Actions" ? " text-right" : ""}`}
                >
                  {column}
                </TableHead>
              ))}
            </TableRow>
          </TableHeader>

          {isLoading ? (
            <InventoryTableSkeleton rowCount={Math.min(pageSize, 10)} />
          ) : ingredients.length > 0 ? (
            <TableBody>
              {ingredients.map((ingredient) => (
                <InventoryTableRow
                  key={ingredient.id}
                  ingredient={ingredient}
                  onEdit={onEdit}
                  onArchive={onArchive}
                />
              ))}
            </TableBody>
          ) : (
            <TableBody>
              <TableRow>
                <TableCell colSpan={columns.length} className="h-36 text-center">
                  <p className="py-12 text-center text-sm text-[#64748B]">
                    {hasFilters ? "No ingredients match these filters." : "No ingredients recorded yet."}
                  </p>
                  {hasFilters && <p className="mt-1 text-xs text-[#94A3B8]">Try changing your search or stock status.</p>}
                </TableCell>
              </TableRow>
            </TableBody>
          )}
        </Table>

        <StockPagination
          page={page}
          pageSize={pageSize}
          totalElements={totalElements}
          onPageChange={onPageChange}
          onPageSizeChange={onPageSizeChange}
        />
      </div>
    </section>
  );
}
