import { create } from "zustand";
import { persist } from "zustand/middleware"
import * as accountsApi from "./api";
import type { AuthActions, AuthResponse, AuthState, LoginPayload, OnboardingPayload, User } from "./types";
import { api, publicApi } from "@/app/lib/http";
import { AxiosError, isAxiosError } from "axios";

const initialState: AuthState = {
    status: "loading",
    user: null,
    accessToken: null,
    accounts: [],
    activeUserId: null
};
const signedOut = { status: "unauthenticated", user: null, accessToken: null } as const;
let refreshing: Promise<string> | null = null;

export const useAuthStore = create<AuthState & AuthActions>()(
    persist(
        (set, get) => {

            const applySession = (res: AuthResponse) => {
                set((s) => ({
                    accessToken: res.accessToken,
                    status: "authenticated",
                    user: {
                        id: res.id,
                        firstName: res.firstName,
                        lastName: res.lastName,
                        username: res.username,
                        avatarPath: res.avatarPath,
                        role: res.role,
                        email: res.email,
                        requiresPin: res.requiresPin,
                        isPinLocked: res.isPinLocked
                    },
                    activeUserId: res.id,
                    accounts: [...s.accounts.filter((acc) => acc.id !== res.id), {
                        id: res.id, 
                        firstName: res.firstName,
                        lastName: res.lastName,
                        username: res.username, 
                        role: res.role, 
                        avatarPath: res.avatarPath, 
                        requiresPin: res.requiresPin
                    }
                    ]
                }));
            }
            return {
                ...initialState,
                login: async (payload: LoginPayload) => {
                    const res = await accountsApi.login(payload);
                    applySession(res)
                    return res;
                },
                setUser: (user: User) => {
                    set(({
                        user: user
                    }));
                },
                logout: async () => {
                    const id = get().activeUserId;
                    if (id == null)
                        return;
                    try {
                        accountsApi.logout(id);
                    } finally {
                        get().removeAccount(id);
                    }
                },
                lock: async () => {
                    if (get().user?.isPinLocked) return;
                    try {
                        console.log("locking user", get().user);
                        await accountsApi.lock();
                        set((state) => ({
                            ...state,
                            user: state.user ? {
                                ...state.user,
                                isPinLocked: true
                            } : null
                        }));
                    } catch { /** */ }
                    
                },
                confirmOnboarding: async (payload: OnboardingPayload) => {
                    const res = await accountsApi.completeOnboarding(payload);
                    applySession(res);
                    return res;
                },
                unlock: async (pin: string) => {
                    await accountsApi.unlock(pin);
                    set((s) => ({ status: "authenticated", user: s.user ? { ...s.user, isPinLocked: false } : null }));
                },
                restoreSession: (userId?: number) => {
                    const id = userId ?? get().activeUserId;
                    if (id == null) {
                        console.log("no user found existing, logging out.");
                        set({ ...signedOut });
                        return Promise.reject(new Error("NO_ACTIVE_ACCOUNT"));
                    }
                    refreshing ??= publicApi
                        .post<AuthResponse>("/auth/refresh", { userId: id }, { withCredentials: true })
                        .then(({ data }) => { applySession(data); return data.accessToken; })
                        .catch((e) => {
                            console.log("caught from auth refresh", e);
                            set({ ...signedOut });
                            if (isAxiosError(e) && e.response?.status === 401) {
                                get().removeAccount(id);
                            }
                            throw e
                        }).finally(() => { refreshing = null; });
                    return refreshing;
                },
                setAccessToken: (token: string) => {
                    set(({ accessToken: token }))
                },
                clearSession: () => {
                    set({ ...signedOut })
                },
                switchAccount: async (userId: number, pin?: string | undefined) => {
                    try {
                        const res = await accountsApi.switchAccount(userId, pin);
                        console.log("switchAccount res...........", res)
                        applySession(res);
                        return res;
                    } catch (e) {
                        console.log("switchAccount error...........", e)
                        if (isAxiosError(e)) {
                            const msg = e.response?.data?.error;
                            if (e.response?.status === 401 && msg !== "PIN_ERROR" && msg !== "ACCOUNT_LOCKED") {
                                get().removeAccount(userId);
                            }
                        }
                        throw e
                    }
                },
                removeAccount: (userId: number) =>
                    set((s) => ({
                        accounts: s.accounts.filter((a) => a.id !== userId),
                        ...(s.activeUserId === userId ? { ...signedOut, activeUserId: null } : {})
                    }))

            };
        }
        ,
        { 
            name: "ordex-auth",
            partialize: (s) => ({ accounts: s.accounts, activeUserId: s.activeUserId })
        }
    )
);