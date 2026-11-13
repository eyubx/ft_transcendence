import { api, publicApi } from "@/app/lib/http"
import type { AuthResponse, OnboardingPayload, OnboardingVerification, ChangePasswordPayload, ChangePinPayload, ProfileResponse, FriendResponse } from "./types";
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
    const res = await publicApi.post<AuthResponse>("/auth/onboarding/complete", payload);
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

const changePassword = async (payload: ChangePasswordPayload) => {
    await api.post("/profile/change-password", payload);
}

const changePin = async (payload: ChangePinPayload) => {
    await api.post("/profile/change-pin", payload.enablePin ? payload : { enablePin: false });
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

export { login, logout, validateOnboarding, completeOnboarding, lock, unlock, switchAccount, changePassword, changePin, uploadAvatar, getFriends, requestFriend, acceptFriend, removeFriend };
