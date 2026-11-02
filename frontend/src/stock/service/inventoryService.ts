import { api } from "@/app/lib/http";
import type { InventoryStats } from "@/stock/types/inventory";

export async function getInventoryStats(): Promise<InventoryStats> {
  const response = await api.get<InventoryStats>(
    "/api/stock/ingredients/stats",
  );

  return response.data;
}