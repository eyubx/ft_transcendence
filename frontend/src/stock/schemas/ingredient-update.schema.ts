import { z } from "zod";

import {
  ingredientCategoryIdSchema,
  ingredientMinimumStockSchema,
  ingredientNameSchema,
  ingredientPriceSchema,
  ingredientQuantitySchema,
  ingredientSupplierIdSchema,
  ingredientUnitSchema,
} from "@/stock/schemas/ingredient.schema";

export const ingredientUpdateSchema = z.object({
  name: ingredientNameSchema,
  categoryId: ingredientCategoryIdSchema,
  supplierId: ingredientSupplierIdSchema,
  quantity: ingredientQuantitySchema,
  minimumStock: ingredientMinimumStockSchema,
  price: ingredientPriceSchema,
  unit: ingredientUnitSchema,
});

export type IngredientUpdateFormValues = z.input<
  typeof ingredientUpdateSchema
>;

export type ValidIngredientUpdateFormValues = z.output<
  typeof ingredientUpdateSchema
>;
