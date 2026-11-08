import { flexRender, type Table as TableInstance } from "@tanstack/react-table";

import {
  TableHead,
  TableHeader,
  TableRow,
} from "@/app/components/ui/table";
import type { Ingredient } from "@/stock/types/inventory";

type InventoryTableHeaderProps = {
  table: TableInstance<Ingredient>;
};

export function InventoryTableHeader({ table }: InventoryTableHeaderProps) {
  return (
    <TableHeader>
      {table.getHeaderGroups().map((group) => (
        <TableRow key={group.id} className="border-b border-[#E5E7EB] bg-[#F8FAFC] hover:bg-[#F8FAFC]">
          {group.headers.map((header) => (
            <TableHead key={header.id} className="h-11 whitespace-nowrap px-5 text-[10px] font-semibold uppercase tracking-wide text-[#64748B]">
              {header.isPlaceholder ? null : flexRender(header.column.columnDef.header, header.getContext())}
            </TableHead>
          ))}
        </TableRow>
      ))}
    </TableHeader>
  );
}
