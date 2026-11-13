import { useQuery } from "@tanstack/react-query";

import { inventoryStatsQuery } from "@/stock/queries/inventory-queries";

export function useInventoryStats() {
  return useQuery(inventoryStatsQuery());
}
