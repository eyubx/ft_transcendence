import type { StockStatus } from "@/stock/types/inventory";
import { statusConfig } from "@/stock/constants/stockstatus";

export function formatDate(date: string | null) {
  if (!date) return "—";

  const parsedDate = new Date(`${date}T00:00:00`);

  if (Number.isNaN(parsedDate.getTime())) return "—";

  return new Intl.DateTimeFormat("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  }).format(parsedDate);
}

export function formatPrice(price: number) {
  return new Intl.NumberFormat("en-MA", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(price);
}

export function getStatusConfig(status: StockStatus) {
  return statusConfig[status];
}