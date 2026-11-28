import { api } from "@/app/lib/http";

import {
  EXPIRING_LIMIT,
  EXPIRING_WINDOW_DAYS,
} from "@/stock/constants/expiring";

import type {
  CreateIngredientPayload,
  ExpiringIngredientsResponse,
  GetIngredientsParams,
  Ingredient,
  IngredientPageResponse,
  InventoryStats,
  UpdateIngredientPayload,
} from "@/stock/types/inventory";

const BASE_URL = "/stock/ingredients";

export const getIngredients = async (
  params: GetIngredientsParams,
): Promise<IngredientPageResponse> => {
  const { data } = await api.get<IngredientPageResponse>(`${BASE_URL}`, {
    params,
  });

  return data;
};

export const getInventoryStats = async (): Promise<InventoryStats> => {
  const { data } = await api.get<InventoryStats>(`${BASE_URL}/stats`);

  return data;
};

export const getExpiringIngredients =
  async (): Promise<ExpiringIngredientsResponse> => {
    const { data } = await api.get<ExpiringIngredientsResponse>(
      `${BASE_URL}/expiring`,
      {
        params: {
          withinDays: EXPIRING_WINDOW_DAYS,
          limit: EXPIRING_LIMIT,
        },
      },
    );

    return data;
  };

export const createIngredient = async (
  payload: CreateIngredientPayload,
): Promise<Ingredient> => {
  const { data } = await api.post<Ingredient>(`${BASE_URL}`, payload);

  return data;
};

export const updateIngredient = async (
  id: number,
  payload: UpdateIngredientPayload,
): Promise<Ingredient> => {
  const { data } = await api.put<Ingredient>(`${BASE_URL}/${id}`, payload);

  return data;
};

export const archiveIngredient = async (id: number): Promise<void> => {
  await api.delete(`${BASE_URL}/${id}`);
};
