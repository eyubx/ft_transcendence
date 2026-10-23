import type { ColumnDef } from "@tanstack/react-table";

import type { Ingredient } from "../../types/ingredient";
import StockStatus from "../../common/stockStatus";
import InventoryActions from "./InventoryActions";

type Props = {
  onEdit: (ingredient: Ingredient) => void;
  onDelete: (ingredient: Ingredient) => void;
};

const formatQuantity = (value?: number | null, unit?: string | null) =>
  value == null ? "—" : `${value} ${unit ?? ""}`.trim();

export const createIngredientColumns = ({
  onEdit,
  onDelete,
}: Props): ColumnDef<Ingredient>[] => [
  { accessorKey: "name", header: "Name" },
  { accessorKey: "category", header: "Category", enableSorting: false },
  { accessorKey: "supplier", header: "Supplier", enableSorting: false },
  {
    id: "availableQuantity",
    accessorKey: "quantity",
    header: "Available Quantity",
    cell: ({ row: { original: r } }) => formatQuantity(r.quantity, r.unit),
  },
  {
    accessorKey: "minimumStock",
    header: "Min. Quantity",
    cell: ({ row: { original: r } }) => formatQuantity(r.minimumStock, r.unit),
  },
  {
    accessorKey: "expirationDate",
    header: "Expiration",
    cell: ({ row }) => {
      const date = row.original.expirationDate;
      return date
        ? new Date(`${date}T00:00:00`).toLocaleDateString("en-GB")
        : "—";
    },
  },
  {
    accessorKey: "stockStatus",
    header: "Status",
    enableSorting: false,
    cell: ({ row }) => <StockStatus status={row.original.stockStatus} />,
  },
  {
    id: "actions",
    header: "",
    enableSorting: false,
    cell: ({ row }) => (
      <InventoryActions
        ingredient={row.original}
        onEdit={onEdit}
        onDelete={onDelete}
      />
    ),
  },
];
