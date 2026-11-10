
import { z } from "zod";

export const supplierSchema = z.object({
  name: z
    .string()
    .min(1, "Supplier name is required.")
    .max(100, "Supplier name cannot exceed 100 characters.")
    .refine((value) => value.trim().length > 0, {
      message: "Supplier name is required.",
    }),
});

export type SupplierFormValues = z.infer<typeof supplierSchema>;
