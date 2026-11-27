import type { z } from "zod";
import type { managedRoleSchema, managedUserSchema } from "@/stock/schemas/user.schema";

export type ManagedRole = z.infer<typeof managedRoleSchema>;
export type ManagedUserPayload = z.infer<typeof managedUserSchema>;
export type ManagedUser = Omit<ManagedUserPayload, "role"> & {
  id: number;
  role: ManagedRole | null;
  pendingApproval: boolean;
  onboarded: boolean;
  createdAt: string;
};

export type UserDialogState = { mode: "view" | "edit" | "delete" | "approve"; user: ManagedUser } | { mode: "create" } | null;

export type UserSort = {
  column: "User" | "Email" | "Role" | "Status";
  direction: "asc" | "desc";
};
