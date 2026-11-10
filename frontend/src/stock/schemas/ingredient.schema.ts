
import { z } from "zod";

export const INGREDIENT_UNITS = ["kg", "g", "L", "ml", "pcs"] as const;

export const ingredientSchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, "Ingredient name is required")
    .max(120, "Name cannot exceed 120 characters"),

  categoryId: z.string().min(1, "Please select a category"),

  supplierId: z.string().min(1, "Please select a supplier"),

  quantity: z
    .number({ message: "Initial quantity is required" })
    .finite("Enter a valid quantity")
    .positive("Quantity must be greater than zero"),

  minimumStock: z
    .number({ message: "Minimum stock is required" })
    .finite("Enter a valid minimum stock")
    .min(0, "Minimum stock cannot be negative"),

  price: z
    .number({ message: "Price is required" })
    .finite("Enter a valid price")
    .min(0, "Price cannot be negative"),

  // Accept an empty string while editing, but only output a valid unit.
  unit: z
    .string()
    .min(1, "Please select a unit")
    .pipe(
      z.enum(INGREDIENT_UNITS, {
        message: "Please select a valid unit",
      }),
    ),

  expirationDate: z
    .string()
    .min(1, "Expiration date is required"),
});

export type IngredientFormValues = z.input<typeof ingredientSchema>;
export type ValidIngredientFormValues = z.output<typeof ingredientSchema>;
