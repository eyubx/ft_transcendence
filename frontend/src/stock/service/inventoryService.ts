import { api } from "@/app/lib/http";

import type {
  CategoryOption,
  CreateIngredientPayload,
  GetIngredientsParams,
  IngredientPageResponse,
  InventoryStats,
  SupplierOption,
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

export async function getCategories(): Promise<CategoryOption[]> {
  const response = await api.get<CategoryOption[]>("/api/stock/categories");
  return response.data;
}

export async function getSuppliers(): Promise<SupplierOption[]> {
  const response = await api.get<SupplierOption[]>("/api/stock/suppliers");
  return response.data;
}

export async function createIngredient(
  payload: CreateIngredientPayload,
): Promise<void> {
  await api.post("/api/stock/ingredients", payload);
}