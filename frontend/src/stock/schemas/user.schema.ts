import { z } from "zod";

export const managedRoleSchema = z.enum(["MANAGER", "CHEF", "CASHIER", "WAITER"]);

export const managedUserSchema = z.object({
  firstname: z.string().trim().min(1, "First name is required").max(255),
  lastname: z.string().trim().min(1, "Last name is required").max(255),
  username: z.string().trim().min(1, "Username is required").max(255),
  email: z.string().trim().min(1, "Email is required").email("Enter a valid email address").max(255),
  role: managedRoleSchema,
});
