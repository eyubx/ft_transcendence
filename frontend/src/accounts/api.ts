import { api, publicApi } from "@/app/lib/http"
import type { AuthResponse } from "./types";
import type { loginPayload } from "./types";
const login = async (payload: loginPayload) => {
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


export { login, logout };