import { api, publicApi } from "@/app/lib/http"
import type { AuthResponse, OnboardingPayload, OnboardingVerification } from "./types";
import type { LoginPayload } from "./types";

const login = async (payload: LoginPayload) => {
    const res = await publicApi.post<AuthResponse>(
        "/auth/login", payload);
    console.log("api.ts login", res);
    return res.data;
}

const logout = async () => {
    await api.post("/auth/logout", {}, {
        withCredentials: true
    });
}

const validateOnboarding = async (token: string) => {
    const res = await publicApi.post<OnboardingVerification>("/auth/onboarding/verify", {
        token: token,
    })
    console.log("api.ts validateOnboarding", res);
    return res.data;
}

const completeOnboarding = async (payload: OnboardingPayload) => {
    const res = await publicApi.post<AuthResponse>("", payload);
    console.log("api.ts completeOnboarding", res);
    return res.data;
}
const lockScreen = async () => {
    const res = await api.post("/api/auth/lock");
}
const unlockPin = async (pin: string) => {
    // const res = 
}

export { login, logout, validateOnboarding, completeOnboarding, unlockPin };