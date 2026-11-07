import { z } from "zod";

export const ingredientSchema = z.object({
  name: z.string().trim().min(2, "Name must contain at least 2 characters"),

  categoryId: z.coerce.number().int().positive("Select a category"),

  supplierId: z.coerce.number().int().positive("Select a supplier"),

  quantity: z.coerce.number().min(0.01, "Initial quantity must be greater than 0"),

  minimumStock: z.coerce.number().min(0, "Minimum stock cannot be negative"),

  price: z.coerce.number().min(0, "Price cannot be negative"),

  unit: z.string().trim().min(1, "Select a unit"),

  expirationDate: z.string().min(1, "Expiration date is required"),
});

export type IngredientFormValues = z.infer<typeof ingredientSchema>;