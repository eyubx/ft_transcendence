import { create } from "zustand";

interface AuthState {
    status: "authenticated" | "unauthenticated" | "loading",
    user: {
        id: number,
        name: string,
        username: string,
        role: "WAITER" | "CASHIER" | "CHEF" | "MANAGER",
    } | null,
    accessToken: string | null,
    isLocked: boolean
}

interface AuthActions {
    login: (username: string, password: string) => Promise<void>,
    logout: () => Promise<void>,
    unlock: () => Promise<void>,
    restoreSession: () => Promise<void>,
    setAccessToken: (token: string) => void,
    clearSession: () => void

}

const useAuthStore = create<AuthState & AuthActions>((set, get) => ({
    status: "loading",
    user: null,
    accessToken: null,
    isLocked: false,
    login: async (username: string, password: string) => {
        // set(state => {status: "authenticated"});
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