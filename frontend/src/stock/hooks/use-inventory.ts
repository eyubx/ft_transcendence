import { useQuery } from "@tanstack/react-query";

import { inventoryQuery } from "@/stock/queries/inventory-queries";

import type { GetIngredientsParams } from "@/stock/types/inventory";

export function useInventory(params: GetIngredientsParams) {
  return useQuery(inventoryQuery(params));
}
