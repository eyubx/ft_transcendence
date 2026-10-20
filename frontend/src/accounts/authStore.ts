import { create } from "zustand";

export type User = {
    id: number,
    name: string,
    email: string,
    username: string,
    role: "WAITER" | "CASHIER" | "CHEF" | "MANAGER",
}

interface AuthState {
    status: "authenticated" | "unauthenticated" | "loading",
    user: User | null,
    accessToken: string | null,
    isLocked: boolean
}

interface AuthActions {
    login: (username: string, password: string) => Promise<void>,
    setUser: (user: User) => void,
    logout: () => Promise<void>,
    unlock: () => Promise<void>,
    restoreSession: () => Promise<void>,
    setAccessToken: (token: string) => void,
    clearSession: () => void

}

export const useAuthStore = create<AuthState & AuthActions>((set, get) => ({
    status: "loading",
    user: null,
    accessToken: null,
    isLocked: false,
    login: async (username: string, password: string) => {
        set(state => ({
            ...state,
            status: "authenticated",
            user: {
                id: 0, name: "delulu", username: "delulu", role: "MANAGER"
            }
        }));
    },
    setUser: (user: User) => {
        set(state => ({
            ...state,
            user: user
        }));
    },
    logout: async () => {

    },
    unlock: async () => {

    },
    restoreSession: async () => {

    },
    setAccessToken: (token: string) => {

    },
    clearSession: () => {

    }
}));