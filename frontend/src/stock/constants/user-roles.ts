import type { ManagedRole } from "@/stock/types/user";

export const roleLabels: Record<ManagedRole, string> = {
  MANAGER: "Manager", CHEF: "Chef", CASHIER: "Cashier", WAITER: "Waiter",
};

export function userStatus(user: { pendingApproval: boolean; onboarded: boolean }) {
  if (user.pendingApproval) return "Pending approval";
  return user.onboarded ? "Active" : "Pending onboarding";
}
