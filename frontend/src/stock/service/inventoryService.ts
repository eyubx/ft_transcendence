import { api } from "@/app/lib/http";

import type {
  CreateIngredientPayload,
  GetIngredientsParams,
  IngredientPageResponse,
  InventoryStats,
} from "@/stock/types/inventory";

const BASE_URL = "/api/stock";

export const getIngredients = async (
  params: GetIngredientsParams,
): Promise<IngredientPageResponse> => {
  const { data } = await api.get<IngredientPageResponse>(
    `${BASE_URL}/ingredients`,
    { params },
  );

  return data;
};

export const getInventoryStats = async (): Promise<InventoryStats> => {
  const { data } = await api.get<InventoryStats>(
    `${BASE_URL}/ingredients/stats`,
  );

  return data;
};

export const createIngredient = async (
  payload: CreateIngredientPayload,
): Promise<void> => {
  await api.post(`${BASE_URL}/ingredients`, payload);
};