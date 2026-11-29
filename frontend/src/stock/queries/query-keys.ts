import type { GetIngredientsParams } from "@/stock/types/inventory";
import type { GetMovementsParams } from "@/stock/types/movement";

export const stockKeys = {
  dashboard: {
    stats: () => ["stock", "dashboard", "stats"] as const,
  },

  inventory: {
    ingredients: () => ["stock", "inventory", "ingredients"] as const,
    ingredientList: (params: GetIngredientsParams) =>
      ["stock", "inventory", "ingredients", params] as const,
    stats: () => ["stock", "inventory", "stats"] as const,
    expiring: () => ["stock", "inventory", "expiring"] as const,
    categories: () => ["stock", "inventory", "categories"] as const,
    suppliers: () => ["stock", "inventory", "suppliers"] as const,
  },

  movements: {
    all: () => ["stock", "movements"] as const,
    list: (params: GetMovementsParams) =>
      ["stock", "movements", "list", params] as const,
    stats: () => ["stock", "movements", "stats"] as const,
  },
} as const;
