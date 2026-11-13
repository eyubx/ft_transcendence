import axios, { type CreateAxiosDefaults } from "axios"
import { useAuthStore } from "@/accounts/authStore";

declare module "axios" {
    interface InternalAxiosRequestConfig {
        _authUserId?: number | null;
        _retried?: boolean;
    }
}

const axiosConfig: CreateAxiosDefaults = {
    baseURL: import.meta.env.VITE_API_URL,
    timeout: 15000,
    headers: {
        "Content-Type": "application/json"
    }
}

const publicApi = axios.create(axiosConfig);

const api = axios.create(axiosConfig);

api.interceptors.request.use((config => {
    const { accessToken: token, user } = useAuthStore.getState();
    const userId = user?.id ?? null;
    if (config._retried && config._authUserId !== userId)
        throw new axios.CanceledError("Account changed before retry", config);
    config._authUserId = userId;
    if (token)
        config.headers.Authorization = `Bearer ${token}`
    return config;
}));

api.interceptors.response.use(response => response, async error => {
    if (error.response &&
        error.response.status === 401 &&
        error.response.data?.error === 'TOKEN_EXPIRED' &&
        error.config) {
        const originalRequest = error.config;
        const isSameAccount = () => originalRequest._authUserId != null
            && originalRequest._authUserId === useAuthStore.getState().user?.id;
        if (originalRequest._retried || !isSameAccount())
            return Promise.reject(error)

        originalRequest._retried = true
        try {
            const token = await useAuthStore.getState().restoreSession();
            if (!isSameAccount()) return Promise.reject(error);
            originalRequest.headers.Authorization = `Bearer ${token}`
            return api(originalRequest);
        } catch (e) {
            return Promise.reject(e)
        }
    }
    return Promise.reject(error)
});

export { api, publicApi };
