import { create } from "zustand";
import * as accountsApi from "./api";
import type { AuthActions, AuthResponse, AuthState, LoginPayload, User } from "./types";
import { api, publicApi } from "@/app/lib/http";


const initialState: AuthState = {
    status: "loading",
    user: null,
    accessToken: null
};

let refreshing: Promise<string> | null = null;

export const useAuthStore = create<AuthState & AuthActions>((set, get) => ({
    ...initialState,
    login: async (payload: LoginPayload) => {

        const res = await accountsApi.login(payload);

        // console.log("authStore.ts login", res);

        set(({
            accessToken: res.accessToken,
            status: "authenticated",
            user: {
                id: res.id,
                name: res.name,
                username: res.username,
                role: res.role,
                email: res.email,
                isPinLocked: res.isPinLocked
            }
        }));
        return res;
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
    lock: async () => {

    },
    unlock: async () => {

    },
    restoreSession: () => {
        refreshing ??= publicApi.post<AuthResponse>("/auth/refresh", {}, {
                withCredentials: true
            }).then(({data}) => {
                set({
                    accessToken: data.accessToken,
                    status: "authenticated",
                    user: {
                        id: data.id,
                        name: data.name ,
                        username: data.username ,
                        role:data.role,
                        email: data.email,
                        isPinLocked: data.isPinLocked
                    }
                });
                return data.accessToken;
            }
        )
        .catch((e) => {
            set({...initialState, status: "unauthenticated"});
            throw e
        })
        .finally(() => { refreshing = null; });
        return refreshing;
    },
    setAccessToken: (token: string) => {
        set(({accessToken: token}))
    },
    clearSession: () => {
        set({ ...initialState, status: "unauthenticated" })
    }
}));