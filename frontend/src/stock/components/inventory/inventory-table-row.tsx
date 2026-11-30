import { CalendarDays, Pencil, Trash2 } from "lucide-react";

import { Badge } from "@/app/components/ui/badge";
import { Button } from "@/app/components/ui/button";
import { TableCell, TableRow } from "@/app/components/ui/table";

import { statusConfig } from "@/stock/constants/stock-status";
import type { Ingredient } from "@/stock/types/inventory";
import { formatDate, formatPrice } from "@/stock/utils/formatters";

type InventoryTableRowProps = {
  ingredient: Ingredient;
  onEdit: (ingredient: Ingredient) => void;
  onArchive: (ingredient: Ingredient) => void;
};

export function InventoryTableRow({
  ingredient,
  onEdit,
  onArchive,
}: InventoryTableRowProps) {
  const status = statusConfig[ingredient.stockStatus];

  return (
    <TableRow className="border-b border-[#F1F5F9] transition-colors hover:bg-[#FAFBFC]">
      <TableCell className="px-5 py-4">
        <div className="min-w-0 max-w-[220px]">
          <p
            className="truncate text-xs font-medium text-[#0F172A]"
            title={ingredient.name}
          >
            {ingredient.name}
          </p>
        </div>
      </TableCell>

      <TableCell className="px-5 py-4">
        <span
          className="block max-w-[150px] truncate text-xs text-[#475569]"
          title={ingredient.category || undefined}
        >
          {ingredient.category || "—"}
        </span>
      </TableCell>

      <TableCell className="px-5 py-4">
        <span
          className="block max-w-[150px] truncate text-xs text-[#475569]"
          title={ingredient.supplier || undefined}
        >
          {ingredient.supplier || "—"}
        </span>
      </TableCell>

      <TableCell className="px-5 py-4">
        <span
          className="block max-w-[130px] truncate text-xs font-semibold tabular-nums text-[#0F172A]"
          title={`${ingredient.quantity ?? 0} ${ingredient.unit}`}
        >
          {ingredient.quantity ?? 0} {ingredient.unit}
        </span>
      </TableCell>

      <TableCell className="px-5 py-4">
        <span
          className="block max-w-[130px] truncate text-xs font-medium tabular-nums text-[#0F172A]"
          title={`${formatPrice(ingredient.price)} MAD`}
        >
          {formatPrice(ingredient.price)} MAD
        </span>
      </TableCell>

      <TableCell className="whitespace-nowrap px-5 py-4">
        <Badge
          variant="outline"
          className={`rounded-md px-2 py-1 text-[10px] font-medium ${status.className}`}
        >
          {status.label}
        </Badge>
      </TableCell>

      <TableCell className="px-5 py-4">
        <div
          className="flex max-w-[130px] items-center gap-1.5 text-xs text-[#64748B]"
          title={formatDate(ingredient.expirationDate)}
        >
          <CalendarDays className="size-3.5 shrink-0 text-[#94A3B8]" />
          <span className="min-w-0 truncate tabular-nums">
            {formatDate(ingredient.expirationDate)}
          </span>
        </div>
      </TableCell>

      <TableCell className="whitespace-nowrap px-5 py-4">
        <div className="flex justify-end gap-1">
          <Button
            type="button"
            variant="ghost"
            size="icon"
            aria-label={`Edit ${ingredient.name}`}
            onClick={() => onEdit(ingredient)}
            className="size-8 rounded-md text-[#64748B] hover:bg-[#FFF1EC] hover:text-[#F54E1E]"
          >
            <Pencil className="size-3.5" />
          </Button>

          <Button
            type="button"
            variant="ghost"
            size="icon"
            aria-label={`Archive ${ingredient.name}`}
            onClick={() => onArchive(ingredient)}
            className="size-8 rounded-md text-[#94A3B8] hover:bg-red-50 hover:text-red-600"
          >
            <Trash2 className="size-3.5" />
          </Button>
        </div>
      </TableCell>
    </TableRow>
  );
}
