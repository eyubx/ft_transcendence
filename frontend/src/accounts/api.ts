import { api, publicApi } from "@/app/lib/http"
import type { AuthResponse, OnboardingPayload, OnboardingVerification } from "./types";
import type { LoginPayload } from "./types";

const login = async (payload: LoginPayload) => {
    const res = await publicApi.post<AuthResponse>(
        "/auth/login", payload, {
            withCredentials: true
        });
    console.log("api.ts login", res);
    return res.data;
}

const logout = async (userId: number) => {
    await api.post("/auth/logout", { userId }, {
        withCredentials: true
    });
}

const validateOnboarding = async (token: string) => {
    const res = await publicApi.post<OnboardingVerification>("/auth/onboarding/verify", {
        token: token,
    }, { withCredentials: true});
    console.log("api.ts validateOnboarding", res);
    return res.data;
}

const completeOnboarding = async (payload: OnboardingPayload) => {
    const res = await publicApi.post<AuthResponse>("/auth/onboarding/completed", payload);
    console.log("api.ts completeOnboarding", res);
    return res.data;
}
const lock = async () => {
    try {
        const res = await api.post("/auth/lock");
        console.log("rest lockScreen api.ts ", res);
        return res.data;
    } catch (e) {
        console.log("api.ts:lockScreen ", e)
        throw e
    }
    
}
const unlock = async (pin: string) => {
    await api.post("/auth/unlock", {pin});
}

const switchAccount = async (userId: number, pin?: string) => {
    const res = await publicApi.post<AuthResponse>(
        "/auth/switch", {userId, pin}, {
        withCredentials: true
    });
    return res.data;
}

export { login, logout, validateOnboarding, completeOnboarding, lock, unlock, switchAccount};