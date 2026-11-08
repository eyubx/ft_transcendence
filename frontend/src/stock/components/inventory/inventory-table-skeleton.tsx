import {
  TableBody,
  TableCell,
  TableRow,
} from "@/app/components/ui/table";

type InventoryTableSkeletonProps = {
  rowCount: number;
  columnCount: number;
};

export function InventoryTableSkeleton({ rowCount, columnCount }: InventoryTableSkeletonProps) {
  return (
    <TableBody aria-hidden="true">
      {Array.from({ length: rowCount }).map((_, row) => (
        <TableRow key={row}>
          {Array.from({ length: columnCount }).map((_, column) => (
            <TableCell key={column} className="px-5 py-4">
              <div className="h-3 w-24 animate-pulse rounded bg-[#F1F5F9] motion-reduce:animate-none" />
            </TableCell>
          ))}
        </TableRow>
      ))}
    </TableBody>
  );
}
