import { api, publicApi } from "@/app/lib/http"
import type { AuthResponse, SignupPayload, SignupResponse, OnboardingPayload, OnboardingVerification, ChangePasswordPayload, ChangePinPayload, ProfileResponse, FriendResponse, UpdateProfilePayload } from "./types";
import type { LoginPayload } from "./types";

const login = async (payload: LoginPayload) => {
    const res = await publicApi.post<AuthResponse>(
        "/auth/login", payload, {
            withCredentials: true
        });
    return res.data;
}

const logout = async (userId: number) => {
    await api.post("/auth/logout", { userId }, {
        withCredentials: true
    });
}

const signup = async (payload: SignupPayload) => {
    const response = await publicApi.post<SignupResponse>("/auth/signup", payload);
    return response.data;
};

const validateOnboarding = async (token: string) => {
    const res = await publicApi.post<OnboardingVerification>("/auth/onboarding/verify", {
        token: token,
    }, { withCredentials: true});
    return res.data;
}

const completeOnboarding = async (payload: OnboardingPayload) => {
    const res = await publicApi.post<AuthResponse>("/auth/onboarding/complete", payload, { withCredentials: true });
    return res.data;
}
const lock = async () => {
    const res = await api.post("/auth/lock");
    return res.data;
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

const changePassword = async (payload: ChangePasswordPayload) => {
    await api.post("/profile/change-password", payload);
}

const changePin = async (payload: ChangePinPayload) => {
    await api.post("/profile/change-pin", payload.enablePin ? payload : { enablePin: false });
}

const updateProfile = async (payload: UpdateProfilePayload) => {
    const res = await api.put<ProfileResponse>("/profile", payload);
    return res.data;
}

const uploadAvatar = async (file: File) => {
    if (!/\.(jpe?g|a?png|webp)$/i.test(file.name)) {
        throw new Error("Choose a JPG, PNG, or WebP image.");
    }
    if (!file.size || file.size > 5 * 1024 * 1024) {
        throw new Error("Choose an image smaller than 5 MB.");
    }

    const payload = new FormData();
    payload.append("avatar", file);
    const res = await api.post<ProfileResponse>("/profile/avatar", payload, {
        headers: { "Content-Type": undefined }
    });
    return res.data;
}

const getFriends = async () => {
    const res = await api.get<FriendResponse[]>("/friends");
    return res.data;
};

const requestFriend = async (userId: number) => {
    await api.post(`/friends/${userId}`);
};

const acceptFriend = async (userId: number) => {
    await api.put(`/friends/${userId}`);
};

const removeFriend = async (userId: number) => {
    await api.delete(`/friends/${userId}`);
};

export { login, signup, logout, validateOnboarding, completeOnboarding, lock, unlock, switchAccount, changePassword, changePin, updateProfile, uploadAvatar, getFriends, requestFriend, acceptFriend, removeFriend };
