import { queryOptions } from "@tanstack/react-query";

import {
  getIngredients,
  getInventoryStats,
} from "@/stock/service/inventoryService";

import { getCategories } from "@/stock/service/categoryService";
import { getSuppliers } from "@/stock/service/supplierService";

import type { GetIngredientsParams } from "@/stock/types/inventory";

export const inventoryQuery = (params: GetIngredientsParams) =>
  queryOptions({
    queryKey: ["inventory", "ingredients", params],
    queryFn: () => getIngredients(params),
  });

export const inventoryStatsQuery = () =>
  queryOptions({
    queryKey: ["inventory", "stats"],
    queryFn: getInventoryStats,
  });

export const categoriesQuery = () =>
  queryOptions({
    queryKey: ["inventory", "categories"],
    queryFn: getCategories,
  });

export const suppliersQuery = () =>
  queryOptions({
    queryKey: ["inventory", "suppliers"],
    queryFn: getSuppliers,
  });