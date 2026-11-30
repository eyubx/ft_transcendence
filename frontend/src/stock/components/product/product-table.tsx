import { ImageOff, Pencil, Trash2 } from "lucide-react";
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
import { formatPrice } from "@/stock/utils/formatters";
import type { Product } from "./product-api";

type ProductsTableProps = {
  products: Product[];
  totalElements: number;
  page: number;
  pageSize: number;
  isLoading: boolean;
  isFetching: boolean;
  hasFilters: boolean;
  onPageChange: (page: number) => void;
  onPageSizeChange: (size: number) => void;
  onEdit: (product: Product) => void;
  onDelete: (product: Product) => void;
};

export function ProductsTable({
  products,
  totalElements,
  page,
  pageSize,
  isLoading,
  isFetching,
  hasFilters,
  onPageChange,
  onPageSizeChange,
  onEdit,
  onDelete,
}: ProductsTableProps) {
  return (
    <section
      aria-label="Products"
      aria-busy={isFetching}
      className="overflow-hidden rounded-md border border-[#E5E7EB] bg-white"
    >
      <Table>
        <TableHeader>
          <TableRow className="border-b border-[#E5E7EB] bg-[#F8FAFC] hover:bg-[#F8FAFC]">
            {["Product", "Category", "Price", "Recipe", "Actions"].map(
              (column) => (
                <TableHead
                  key={column}
                  className={`h-11 whitespace-nowrap px-5 text-[10px] font-semibold uppercase tracking-wide text-[#64748B]${column === "Actions" ? " text-right" : ""}`}
                >
                  {column}
                </TableHead>
              ),
            )}
          </TableRow>
        </TableHeader>
        <TableBody>
          {isLoading ? (
            <TableRow>
              <TableCell colSpan={5} className="h-36 text-center">
                <p role="status" className="text-sm text-[#64748B]">
                  Loading products...
                </p>
              </TableCell>
            </TableRow>
          ) : products.length ? (
            products.map((product) => (
              <TableRow
                key={product.id}
                className="border-b border-[#F1F5F9] hover:bg-[#FAFBFC]"
              >
                <TableCell className="px-5 py-4">
                  <div className="flex items-center gap-3">
                    {product.image ? (
                      <img
                        src={product.image}
                        alt=""
                        className="size-10 shrink-0 rounded-md border border-neutral-100 object-cover"
                      />
                    ) : (
                      <span
                        aria-hidden
                        className="flex size-10 shrink-0 items-center justify-center rounded-md bg-[#FFF4F0] text-[#F54E1E]"
                      >
                        <ImageOff className="size-4" />
                      </span>
                    )}
                    <div className="min-w-0 max-w-[220px]">
                      <p
                        className="truncate text-[13px] font-medium text-[#0F172A]"
                        title={product.title}
                      >
                        {product.title}
                      </p>
                      {product.description && (
                        <p
                          className="mt-1 max-w-sm truncate text-xs text-[#94A3B8]"
                          title={product.description}
                        >
                          {product.description}
                        </p>
                      )}
                    </div>
                  </div>
                </TableCell>
                <TableCell className="px-5 text-xs text-[#64748B]">
                  <span
                    className="block max-w-[150px] truncate"
                    title={product.category.title}
                  >
                    {product.category.title}
                  </span>
                </TableCell>
                <TableCell className="px-5 text-xs tabular-nums text-[#475569]">
                  <span
                    className="block max-w-[120px] truncate"
                    title={`${formatPrice(product.price)} MAD`}
                  >
                    {formatPrice(product.price)} MAD
                  </span>
                </TableCell>
                <TableCell className="px-5 text-xs text-[#64748B]">
                  <span className="block max-w-[140px] truncate">
                    {product.ingredients.length
                      ? `${product.ingredients.length} ingredient${product.ingredients.length === 1 ? "" : "s"}`
                      : "No recipe"}
                  </span>
                </TableCell>
                <TableCell className="px-5">
                  <div className="flex justify-end gap-1">
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon"
                      className="size-8 text-[#64748B]"
                      aria-label={`Edit ${product.title}`}
                      onClick={() => onEdit(product)}
                    >
                      <Pencil className="size-3.5" />
                    </Button>
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon"
                      className="size-8 text-red-500 hover:bg-red-50 hover:text-red-600"
                      aria-label={`Delete ${product.title}`}
                      onClick={() => onDelete(product)}
                    >
                      <Trash2 className="size-3.5" />
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
            ))
          ) : (
            <TableRow>
              <TableCell
                colSpan={5}
                className="h-36 text-center text-sm text-[#64748B]"
              >
                {hasFilters
                  ? "No products match these filters."
                  : "No products recorded yet."}
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>
      <StockPagination
        page={page}
        pageSize={pageSize}
        totalElements={totalElements}
        onPageChange={onPageChange}
        onPageSizeChange={onPageSizeChange}
      />
    </section>
  );
}
