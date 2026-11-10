import type z from "zod";
import {type loginSchema, type onboardingSchema, type userRole} from "./schemas";

export type Role = z.infer<typeof userRole>;

export type User = {
    id: number,
    firstName: string,
    lastName: string,
    avatarPath: string,
    email: string,
    username: string,
    role: Role,
    requiresPin: boolean,
    isPinLocked: boolean
}

export interface AuthResponse extends User {
    accessToken: string;
}

export type Account = Pick<User, "id" | "firstName" | "lastName" | "username" | "role" | "avatarPath" | "requiresPin">;

export interface AuthState {
    status: "authenticated" | "unauthenticated" | "loading";
    user: User | null;
    accessToken: string | null;
    accounts: Account[];
    activeUserId: number | null;
}

export interface AuthActions {
    login: (payload: LoginPayload) => Promise<AuthResponse>;
    setUser: (user: User) => void;
    logout: () => Promise<void>;
    lock: () => Promise<void>;
    unlock: (pin: string) => Promise<void>;
    confirmOnboarding: (payload: OnboardingPayload) => Promise<AuthResponse>;
    restoreSession: (userId?: number) => Promise<string>;
    setAccessToken: (token: string) => void;
    clearSession: () => void;
    switchAccount: (userId: number, pin?: string) => Promise<AuthResponse>;
    removeAccount: (userId: number) => void;
}

export interface OnboardingVerification {
    token: string

}

export type LoginPayload = z.infer<typeof loginSchema>

export type OnboardingPayload = z.infer<typeof onboardingSchema>

export type ApiError = {
    error?: string;
    message?: string;
    errors?: Record<string, string[]>;
};
