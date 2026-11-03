import { api } from "@/app/lib/http";

import type {
  GetIngredientsParams,
  IngredientPageResponse,
  InventoryStats,
} from "@/stock/types/inventory";

export async function getIngredients(
  params: GetIngredientsParams,
): Promise<IngredientPageResponse> {
  const response = await api.get<IngredientPageResponse>(
    "/api/stock/ingredients",
    {
      params,
    },
  );

  return response.data;
}

export async function getInventoryStats(): Promise<InventoryStats> {
  const response = await api.get<InventoryStats>(
    "/api/stock/ingredients/stats",
  );

  return response.data;
}