import { create } from "zustand";
import * as accountsApi from "./api";
import type { AuthActions, AuthState, LoginPayload, User } from "./types";


const initialState: AuthState = {
    status: "loading",
    user: null,
    accessToken: null,
    isLocked: false,
};

export const useAuthStore = create<AuthState & AuthActions>((set, get) => ({
    ...initialState,
    login: async (payload: LoginPayload) => {

        const res = await accountsApi.login(payload);

        console.log("authStore.ts login", res);

        set(({
            accessToken: res.accessToken,
            status: "authenticated",
            user: {
                id: res.id,
                name: res.name,
                username: res.username,
                role: res.role,
                email: res.email
            }
        }));

    },
    setUser: (user: User) => {
        set(({
            user: user
        }));
    },
    logout: async () => {
        try {
            accountsApi.logout();
        } finally {
            get().clearSession();
        }
    },
    unlock: async () => {

    },
    restoreSession: async () => {

    },
    setAccessToken: (token: string) => {
        set(({accessToken: token}))
    },
    clearSession: () => {
        set({ ...initialState, status: "unauthenticated" })
    }
}));