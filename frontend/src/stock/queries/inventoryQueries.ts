import { queryOptions } from "@tanstack/react-query";

import {
  getIngredients,
  getInventoryStats,
} from "@/stock/service/inventoryService";

import type { GetIngredientsParams } from "@/stock/types/inventory";

export const inventoryQuery = (
  params: GetIngredientsParams,
) =>
  queryOptions({
    queryKey: ["inventory", "ingredients", params],
    queryFn: () => getIngredients(params),
  });

export const inventoryStatsQuery = () =>
  queryOptions({
    queryKey: ["inventory", "stats"],
    queryFn: getInventoryStats,
  });