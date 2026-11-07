import axios, { type CreateAxiosDefaults } from "axios"
import { useAuthStore } from "@/accounts/authStore";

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
    console.log("config", config);
    const token = useAuthStore.getState().accessToken;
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
        if (originalRequest._retried)
            return Promise.reject(error)

        originalRequest._retried = true
        try {
            const token = await useAuthStore.getState().restoreSession();
            originalRequest.headers.Authorization = `Bearer ${token}`
            return api(originalRequest);
        } catch (e) {
            return Promise.reject(e)
        }
    }
    return Promise.reject(error)
});

export { api, publicApi };