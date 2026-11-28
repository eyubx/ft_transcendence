import { queryOptions } from "@tanstack/react-query";

import { stockKeys } from "@/stock/queries/query-keys";

import {
  getExpiringIngredients,
  getIngredients,
  getInventoryStats,
} from "@/stock/service/inventory.service";
import { getCategories } from "@/stock/service/category.service";
import { getSuppliers } from "@/stock/service/supplier.service";

import type { GetIngredientsParams } from "@/stock/types/inventory";

export const inventoryQuery = (params: GetIngredientsParams) =>
  queryOptions({
    queryKey: stockKeys.inventory.ingredientList(params),
    queryFn: () => getIngredients(params),
  });

export const inventoryStatsQuery = () =>
  queryOptions({
    queryKey: stockKeys.inventory.stats(),
    queryFn: getInventoryStats,
  });

export const expiringIngredientsQuery = () =>
  queryOptions({
    queryKey: stockKeys.inventory.expiring(),
    queryFn: getExpiringIngredients,
  });

export const categoriesQuery = () =>
  queryOptions({
    queryKey: stockKeys.inventory.categories(),
    queryFn: getCategories,
  });

export const suppliersQuery = () =>
  queryOptions({
    queryKey: stockKeys.inventory.suppliers(),
    queryFn: getSuppliers,
  });
