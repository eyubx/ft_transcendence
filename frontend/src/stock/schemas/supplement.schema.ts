import { z } from "zod";

export const supplementSchema = z.object({
  title: z
    .string()
    .min(1, "Supplement name is required.")
    .max(100, "Supplement name cannot exceed 100 characters.")
    .refine((value) => value.trim().length > 0, {
      message: "Supplement name is required.",
    }),
  type: z.string().max(50, "Type cannot exceed 50 characters."),
  price: z
    .number({ error: "Enter a valid price." })
    .min(0, "Price cannot be negative.")
    .max(9999999999.99)
    .refine(
      (value) => Math.abs(value * 100 - Math.round(value * 100)) < 0.0001,
      "Use at most two decimal places.",
    ),
});

export type SupplementFormValues = z.infer<typeof supplementSchema>;
