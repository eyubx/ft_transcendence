import { useAuthStore } from "@/accounts/authStore";
import type { Role } from "@/accounts/types";
import { redirect } from "react-router";

export const requireRole = (allowed?: Role[]) => async () => {
    const authStore = useAuthStore.getState();
    if (authStore.status === "loading")
        await authStore.restoreSession();
    const {status, user} = useAuthStore.getState();
    if (status !== "authenticated" || !user) {
        throw redirect('/accounts/login');
    }
    if (allowed && !allowed.includes(user.role))
        throw redirect('/forbidden');
    return null
} 