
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
    className:
      "border-emerald-500/20 bg-emerald-500/10 text-emerald-600",
  },
  LOW_STOCK: {
    label: "Low stock",
    className:
      "border-amber-500/20 bg-amber-500/10 text-amber-600",
  },
  OUT_OF_STOCK: {
    label: "Out of stock",
    className:
      "border-rose-500/20 bg-rose-500/10 text-rose-600",
  },
  EXPIRED: {
    label: "Expired",
    className:
      "border-violet-500/20 bg-violet-500/10 text-violet-600",
  },
};
