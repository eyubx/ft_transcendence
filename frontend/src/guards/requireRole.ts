import { useAuthStore } from "@/accounts/authStore";
import type { Role } from "@/accounts/types";
import { redirect } from "react-router";

export const requireRole = (allowed?: Role[]) => async () => {
    const authStore = useAuthStore.getState();
    if (authStore.status === "loading") {
        try {
            await authStore.restoreSession();
        } catch { /*  */}
    }
        
    const {status, user} = useAuthStore.getState();
    if (status !== "authenticated" || !user) {
        throw redirect('/accounts/switch');
    }

    if (user?.isPinLocked) {
        throw redirect(`/accounts/${user.id}/unlock`);
    }

    if (allowed && !allowed.includes(user.role))
        throw redirect('/forbidden');

    return null
}

const ROUTE_MAP: Record<Role, string> = {
  "WAITER": '/permissions/waiter',
  "MANAGER": '/permissions/manager',
  "CASHIER": '/permissions/cashier',
  "CHEF": '/permissions/chef',
};

export const defaultRoute = (role: Role): string => {
  return ROUTE_MAP[role] || "/accounts/login";
};