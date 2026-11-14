import type { z } from "zod";
import type { managedRoleSchema, managedUserSchema } from "@/stock/schemas/user.schema";

export type ManagedRole = z.infer<typeof managedRoleSchema>;
export type ManagedUserPayload = z.infer<typeof managedUserSchema>;
export type ManagedUser = ManagedUserPayload & {
  id: number;
  onboarded: boolean;
  createdAt: string;
};

export type UserDialogState = { mode: "view" | "edit" | "delete"; user: ManagedUser } | { mode: "create" } | null;

export type UserSort = {
  column: "User" | "Email" | "Role" | "Status";
  direction: "asc" | "desc";
};
