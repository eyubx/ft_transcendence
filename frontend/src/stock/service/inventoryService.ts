import { api } from "@/app/lib/http";

import type {
  GetIngredientsParams,
  Ingredient,
  IngredientPageResponse,
  InventoryStats,
  UpdateIngredientRequest,
} from "@/stock/types/inventory";

export async function getIngredients(
  params: GetIngredientsParams,
): Promise<IngredientPageResponse> {
  const response = await api.get<IngredientPageResponse>(
    "/api/stock/ingredients",
    { params },
  );

  return response.data;
}

export async function getInventoryStats(): Promise<InventoryStats> {
  const response = await api.get<InventoryStats>(
    "/api/stock/ingredients/stats",
  );

  return response.data;
}

export async function deleteIngredient(id: number): Promise<void> {
  await api.delete(`/api/stock/ingredients/${id}`);
}

export async function updateIngredient(
  id: number,
  payload: UpdateIngredientRequest,
): Promise<Ingredient> {
  const response = await api.put<Ingredient>(
    `/api/stock/ingredients/${id}`,
    payload,
  );

  return response.data;
}