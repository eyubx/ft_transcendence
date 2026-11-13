import type { StockStatus } from "../types/inventory";

export const statusOptions: {
  value: StockStatus;
  label: string;
}[] = [
  {
    value: "LOW_STOCK",
    label: "Low stock",
  },
  {
    value: "OUT_OF_STOCK",
    label: "Out of stock",
  },
  {
    value: "IN_STOCK",
    label: "In stock",
  },
  {
    value: "EXPIRED",
    label: "Expired",
  },
];

export const statusConfig: Record<
  StockStatus,
  { label: string; className: string }
> = {
  IN_STOCK: {
    label: "In stock",
    className: "border-emerald-200 bg-emerald-50 text-emerald-700",
  },
  LOW_STOCK: {
    label: "Low stock",
    className: "border-amber-200 bg-amber-50 text-amber-700",
  },
  OUT_OF_STOCK: {
    label: "Out of stock",
    className: "border-red-200 bg-red-50 text-red-700",
  },
  EXPIRED: {
    label: "Expired",
    className: "border-orange-200 bg-orange-50 text-orange-700",
  },
};
