import type z from "zod";
import {type loginSchema, type signupSchema, type onboardingSchema, type userRole, type changePasswordSchema, type changePinSchema, type updateProfileSchema} from "./schemas";

export type Role = z.infer<typeof userRole>;

export type User = {
    id: number,
    firstName: string,
    lastName: string,
    avatar: string,
    email: string,
    username: string,
    role: Role,
    requiresPin: boolean,
    isPinLocked: boolean
}

export interface AuthResponse extends User {
    accessToken: string;
}

export type Account = Pick<User, "id" | "firstName" | "lastName" | "username" | "role" | "avatar" | "requiresPin">;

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

export type SignupPayload = z.infer<typeof signupSchema>;

export type SignupResponse = { pendingApproval: boolean };

export type OnboardingPayload = z.infer<typeof onboardingSchema>

export type ChangePasswordPayload = z.infer<typeof changePasswordSchema>;
export type ChangePinPayload = z.infer<typeof changePinSchema>;
export type UpdateProfilePayload = z.infer<typeof updateProfileSchema>;

export type ApiError = {
    error?: string;
    message?: string;
    errors?: Record<string, string[]>;
};

export type ProfileResponse = Omit<User, "requiresPin" | "isPinLocked"> & {
    isOnline: boolean;
};

export type FriendResponse = Pick<User, "id" | "firstName" | "lastName" | "username" | "avatar"> & {
    status: "NONE" | "SENT" | "RECEIVED" | "ACCEPTED";
};
