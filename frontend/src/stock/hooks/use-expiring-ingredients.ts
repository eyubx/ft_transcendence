import { useQuery } from "@tanstack/react-query";

import { expiringIngredientsQuery } from "@/stock/queries/inventory-queries";

export function useExpiringIngredients() {
  return useQuery(expiringIngredientsQuery());
}
