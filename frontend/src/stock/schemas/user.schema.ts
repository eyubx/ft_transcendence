import { z } from "zod";
import { signupSchema } from "@/accounts/schemas";

export const managedRoleSchema = z.enum(["MANAGER", "CHEF", "CASHIER", "WAITER"]);

export const managedUserSchema = signupSchema.extend({
  role: managedRoleSchema,
});
