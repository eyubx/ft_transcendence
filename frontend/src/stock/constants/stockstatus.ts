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