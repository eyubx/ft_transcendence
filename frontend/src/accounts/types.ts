import type z from "zod";
import type { loginSchema, onboardingSchema } from "./schemas";

export type Role = "WAITER" | "CASHIER" | "CHEF" | "MANAGER";

export type User = {
    id: number,
    name: string,
    email: string,
    username: string,
    role: Role,
    isPinLocked: boolean
}

export interface AuthResponse extends User {
    accessToken: string;
}

export interface AuthState {
    status: "authenticated" | "unauthenticated" | "loading",
    user: User | null,
    accessToken: string | null
}

export interface AuthActions {
    login: (payload: LoginPayload) => Promise<AuthResponse>,
    setUser: (user: User) => void,
    logout: () => Promise<void>,
    lock: () => Promise<void>,
    unlock: () => Promise<void>,
    restoreSession: () => Promise<string>,
    setAccessToken: (token: string) => void,
    clearSession: () => void

}

export interface OnboardingVerification {
    requiresPin: boolean,
    onboardingToken: string

}

export type LoginPayload = z.infer<typeof loginSchema>

export type OnboardingPayload = z.infer<typeof onboardingSchema>

export type ApiError = {
    error?: string;
    message?: string;
    errors?: Record<string, string[]>;
};
