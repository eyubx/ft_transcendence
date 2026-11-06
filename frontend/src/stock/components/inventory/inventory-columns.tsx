import type { ColumnDef } from "@tanstack/react-table";
import { CalendarDays, Pencil, Trash2 } from "lucide-react";

import { Badge } from "@/app/components/ui/badge";
import { Button } from "@/app/components/ui/button";

import type { Ingredient } from "@/stock/types/inventory";
import {
  formatDate,
  formatPrice,
  getStatusConfig,
} from "@/stock/utils/inventory.utils";

type InventoryColumnsProps = {
  onEdit: (ingredient: Ingredient) => void;
  onArchive: (ingredient: Ingredient) => void;
};

export function getInventoryColumns({
  onEdit,
  onArchive,
}: InventoryColumnsProps): ColumnDef<Ingredient>[] {
  return [
    {
      accessorKey: "name",
      header: "Ingredient",
      cell: ({ row }) => (
        <div className="min-w-[170px]">
          <p className="text-xs font-semibold text-[#0F172A]">
            {row.original.name}
          </p>
          <p className="mt-0.5 text-[10px] text-[#94A3B8]">
            ID #{row.original.id}
          </p>
        </div>
      ),
    },
    {
      accessorKey: "category",
      header: "Category",
      cell: ({ row }) => (
        <span className="text-xs text-[#475569]">
          {row.original.category || "—"}
        </span>
      ),
    },
    {
      accessorKey: "supplier",
      header: "Supplier",
      cell: ({ row }) => (
        <span className="text-xs text-[#475569]">
          {row.original.supplier || "—"}
        </span>
      ),
    },
    {
      accessorKey: "quantity",
      header: "Quantity",
      cell: ({ row }) => (
        <span className="text-xs font-semibold tabular-nums text-[#0F172A]">
          {row.original.quantity ?? 0} {row.original.unit}
        </span>
      ),
    },
    {
      accessorKey: "price",
      header: "Price",
      cell: ({ row }) => (
        <span className="text-xs font-medium tabular-nums text-[#0F172A]">
          {formatPrice(row.original.price)} MAD
        </span>
      ),
    },
    {
      accessorKey: "stockStatus",
      header: "Status",
      cell: ({ row }) => {
        const config = getStatusConfig(row.original.stockStatus);

        return (
          <Badge
            variant="outline"
            className={`rounded-md px-2 py-1 text-[10px] font-medium ${config.className}`}
          >
            {config.label}
          </Badge>
        );
      },
    },
    {
      accessorKey: "expirationDate",
      header: "Expiration",
      cell: ({ row }) => (
        <div className="flex items-center gap-1.5 text-xs text-[#64748B]">
          <CalendarDays className="size-3.5 text-[#94A3B8]" />
          {formatDate(row.original.expirationDate)}
        </div>
      ),
    },
    {
      id: "actions",
      header: () => <div className="text-right">Actions</div>,
      cell: ({ row }) => (
        <div className="flex justify-end gap-1">
          <Button
            type="button"
            variant="ghost"
            size="icon"
            aria-label={`Edit ${row.original.name}`}
            onClick={() => onEdit(row.original)}
            className="size-8 rounded-lg text-[#64748B] hover:bg-[#FFF1EC] hover:text-[#F54E1E]"
          >
            <Pencil className="size-3.5" />
          </Button>

          <Button
            type="button"
            variant="ghost"
            size="icon"
            aria-label={`Archive ${row.original.name}`}
            onClick={() => onArchive(row.original)}
            className="size-8 rounded-lg text-[#94A3B8] hover:bg-red-50 hover:text-red-600"
          >
            <Trash2 className="size-3.5" />
          </Button>
        </div>
      ),
    },
  ];
}
