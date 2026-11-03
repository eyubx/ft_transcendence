import { useQuery } from "@tanstack/react-query";

import { inventoryStatsQuery } from "@/stock/queries/inventoryQueries";

export function useInventoryStats() {
  return useQuery(inventoryStatsQuery());
}