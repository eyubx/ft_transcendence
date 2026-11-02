import { queryOptions } from "@tanstack/react-query";

import { getInventoryStats } from "@/stock/service/inventoryService";

export const inventoryStatsQuery = () =>
  queryOptions({
    queryKey: ["inventory", "stats"],
    queryFn: getInventoryStats,
  });