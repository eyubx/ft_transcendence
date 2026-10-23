import { useMemo, type ReactNode } from "react";
import {
  flexRender,
  getCoreRowModel,
  useReactTable,
  type SortDirection,
} from "@tanstack/react-table";
import {
  ArrowDown,
  ArrowUp,
  ChevronLeft,
  ChevronRight,
  ChevronsUpDown,
  Search,
} from "lucide-react";

import { Button } from "@/app/components/ui/button";
import { Input } from "@/app/components/ui/input";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/app/components/ui/table";

import { useIngredients } from "../../hooks/useIngredients";
import { PAGE_SIZE, useInventoryStore } from "../../stores/inventoryStore";
import type { Ingredient } from "../../types/ingredient";
import { createIngredientColumns } from "./InventoryColumns";

const EMPTY: Ingredient[] = [];

// TODO: replace with real handlers
const onEdit = (ingredient: Ingredient) => console.log("Edit:", ingredient);
const onDelete = (ingredient: Ingredient) => console.log("Delete:", ingredient);

const SortIcon = ({ sorted }: { sorted: false | SortDirection }) =>
  sorted === "asc" ? (
    <ArrowUp className="size-4" />
  ) : sorted === "desc" ? (
    <ArrowDown className="size-4" />
  ) : (
    <ChevronsUpDown className="size-4 opacity-60" />
  );

const MessageRow = ({
  colSpan,
  children,
}: {
  colSpan: number;
  children: ReactNode;
}) => (
  <TableRow>
    <TableCell
      colSpan={colSpan}
      className="h-40 text-center text-muted-foreground"
    >
      {children}
    </TableCell>
  </TableRow>
);

export default function InventoryTable() {
  const { search, page, sorting, setSearch, setPage, setSorting } =
    useInventoryStore();
  const { data, isLoading, isFetching } = useIngredients();

  const columns = useMemo(
    () => createIngredientColumns({ onEdit, onDelete }),
    [],
  );

  const table = useReactTable({
    data: data?.content ?? EMPTY,
    columns,
    getCoreRowModel: getCoreRowModel(),
    manualPagination: true,
    manualSorting: true,
    state: { sorting },
    onSortingChange: setSorting,
  });

  const rows = table.getRowModel().rows;
  const totalElements = data?.totalElements ?? 0;
  const totalPages = data?.totalPages ?? 0;
  const from = totalElements === 0 ? 0 : page * PAGE_SIZE + 1;
  const to = Math.min((page + 1) * PAGE_SIZE, totalElements);

  return (
    <div className="flex min-h-0 flex-1 flex-col overflow-hidden rounded-lg border bg-white">
      {/* Search */}
      <div className="flex shrink-0 items-center border-b p-4">
        <div className="relative max-w-md flex-1">
          <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search ingredients..."
            className="h-10 pl-9"
          />
        </div>
      </div>

      {/* Table */}
      <div className="min-h-0 flex-1 overflow-auto">
        <Table>
          <TableHeader>
            {table.getHeaderGroups().map((group) => (
              <TableRow key={group.id}>
                {group.headers.map((header) => {
                  const { column } = header;
                  const canSort = column.getCanSort();
                  return (
                    <TableHead
                      key={header.id}
                      className="sticky top-0 z-20 bg-orange-500 px-5 text-xs font-semibold text-white"
                    >
                      <div
                        className={`flex items-center gap-2 ${
                          canSort
                            ? "cursor-pointer select-none hover:text-orange-100"
                            : ""
                        }`}
                        onClick={column.getToggleSortingHandler()}
                      >
                        {flexRender(
                          column.columnDef.header,
                          header.getContext(),
                        )}
                        {canSort && <SortIcon sorted={column.getIsSorted()} />}
                      </div>
                    </TableHead>
                  );
                })}
              </TableRow>
            ))}
          </TableHeader>

          <TableBody>
            {isLoading ? (
              <MessageRow colSpan={columns.length}>
                Loading ingredients...
              </MessageRow>
            ) : rows.length === 0 ? (
              <MessageRow colSpan={columns.length}>
                <span className="block font-medium text-foreground">
                  No ingredients found
                </span>
                <span className="text-sm">Try changing your search.</span>
              </MessageRow>
            ) : (
              rows.map((row) => (
                <TableRow
                  key={row.id}
                  className="h-14 odd:bg-white even:bg-muted/30 hover:bg-orange-50/40"
                >
                  {row.getVisibleCells().map((cell) => (
                    <TableCell
                      key={cell.id}
                      className="whitespace-nowrap px-5 py-3 text-sm"
                    >
                      {flexRender(
                        cell.column.columnDef.cell,
                        cell.getContext(),
                      )}
                    </TableCell>
                  ))}
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>

      {/* Pagination */}
      <div className="flex shrink-0 items-center justify-between border-t bg-white px-5 py-3">
        <span className="text-sm text-muted-foreground">
          Showing <b className="text-foreground">{from}</b> to{" "}
          <b className="text-foreground">{to}</b> of{" "}
          <b className="text-foreground">{totalElements}</b>
        </span>

        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            disabled={page === 0 || isFetching}
            onClick={() => setPage(page - 1)}
          >
            <ChevronLeft />
            Previous
          </Button>

          <span className="min-w-16 text-center text-sm">
            {totalPages ? page + 1 : 0} / {totalPages}
          </span>

          <Button
            variant="outline"
            size="sm"
            disabled={page + 1 >= totalPages || isFetching}
            onClick={() => setPage(page + 1)}
          >
            Next
            <ChevronRight />
          </Button>
        </div>
      </div>
    </div>
  );
}
