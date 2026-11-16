import { z } from "zod";

export const productSchema = z.object({
  title: z.string().trim().min(1, "Enter a product title.").max(255),
  description: z.string().trim().max(255),
  price: z.number({ error: "Enter a valid price." }).min(0).max(9999999999.99)
    .refine(value => Math.abs(value * 100 - Math.round(value * 100)) < 0.0001, "Use at most two decimal places."),
  categoryId: z.number({ error: "Choose a category." }).int().positive("Choose a category."),
  ingredients: z.array(z.object({
    ingredientId: z.number().int().positive(),
    name: z.string(),
    unit: z.string(),
    requiredAmount: z.number({ error: "Enter a valid quantity." }).positive("Quantity must be positive.").max(1000000000),
  })).refine(entries => new Set(entries.map(entry => entry.ingredientId)).size === entries.length,
    "Each ingredient can appear only once."),
});

export type ProductFormValues = z.infer<typeof productSchema>;
