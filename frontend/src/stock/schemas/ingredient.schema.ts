import { z } from "zod";

export const INGREDIENT_UNITS = ["kg", "g", "L", "ml", "pcs"] as const;

export const ingredientNameSchema = z
  .string()
  .trim()
  .min(1, "Ingredient name is required")
  .max(120, "Name cannot exceed 120 characters");

export const ingredientCategoryIdSchema = z
  .string()
  .min(1, "Please select a category");

export const ingredientSupplierIdSchema = z
  .string()
  .min(1, "Please select a supplier");

export const ingredientUnitSchema = z
  .string()
  .min(1, "Please select a unit")
  .pipe(
    z.enum(INGREDIENT_UNITS, {
      message: "Please select a valid unit",
    }),
  );

export const ingredientPriceSchema = z
  .number({ message: "Price is required" })
  .finite("Enter a valid price")
  .min(0, "Price cannot be negative");

export const ingredientMinimumStockSchema = z
  .number({ message: "Minimum stock is required" })
  .finite("Enter a valid minimum stock")
  .min(0, "Minimum stock cannot be negative");

export const ingredientInitialQuantitySchema = z
  .number({ message: "Initial quantity is required" })
  .finite("Enter a valid quantity")
  .positive("Quantity must be greater than zero");

export const ingredientQuantitySchema = z
  .number({ message: "Quantity is required" })
  .finite("Enter a valid quantity")
  .min(0, "Quantity cannot be negative");

export const ingredientExpirationDateSchema = z
  .string()
  .min(1, "Expiration date is required");

export const ingredientSchema = z.object({
  name: ingredientNameSchema,
  categoryId: ingredientCategoryIdSchema,
  supplierId: ingredientSupplierIdSchema,
  quantity: ingredientInitialQuantitySchema,
  minimumStock: ingredientMinimumStockSchema,
  price: ingredientPriceSchema,
  unit: ingredientUnitSchema,
  expirationDate: ingredientExpirationDateSchema,
});

export type IngredientFormValues = z.input<typeof ingredientSchema>;
export type ValidIngredientFormValues = z.output<typeof ingredientSchema>;
