
import { z } from "zod";

export const categorySchema = z.object({
  title: z
    .string()
    .min(1, "Category name is required.")
    .max(100, "Category name cannot exceed 100 characters.")
    .refine((value) => value.trim().length > 0, {
      message: "Category name is required.",
    }),
});

export type CategoryFormValues = z.infer<typeof categorySchema>;
