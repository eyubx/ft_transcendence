import axios, { type CreateAxiosDefaults } from "axios"
import { useAuthStore } from "@/accounts/authStore";


const axiosConfig: CreateAxiosDefaults = {
    baseURL: import.meta.env.API_URL,
    timeout: 5000,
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
    if (error.response && error.response.status === 401 && error.configs) {
        const originalRequest = error.config;
        if (originalRequest._retry)
            return Promise.reject(error)

        originalRequest._retry = true
        try {
            const res = await publicApi.post("auth/refresh", {}, {
                withCredentials: true
            });
            const token = res.data.accessToken;
            const user = {id: res.data.id,}
            useAuthStore.getState().setAccessToken(token);
            useAuthStore.getState().setUser({})
        }
        ;
        if (res.data) {
            useAuthStore.setState(set => set.accessToken = res.data);
            return Promise.resolve(error)
        }
    }
    return Promise.reject(error)
});

export {api, publicApi};