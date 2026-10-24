import { api, publicApi } from "@/app/lib/http"
import type { AuthResponse } from "./types";
import type { LoginPayload } from "./types";
const login = async (payload: LoginPayload) => {
    const res = await publicApi.post<AuthResponse>(
        "/auth/login", {
        ...payload
    });
    console.log("api.ts login", res);
    return res.data;
}

const logout = async () => {
    await api.post("/auth/logout", {}, {
        withCredentials: true
    });
}

const validateOnboarding = async (token: string) => {
    const res = await publicApi.post("/auth/onboarding/verify", {
        token: token,
    })
    console.log("api.ts validateOnboarding", res);
    return res.data;
}

export { login, logout, validateOnboarding };