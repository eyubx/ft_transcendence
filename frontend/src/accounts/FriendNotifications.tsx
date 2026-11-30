import { useEffect } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { fetchEventSource } from "@microsoft/fetch-event-source";
import { toast } from "@/app/components/ui/toast";
import { api } from "@/app/lib/http";
import { useAuthStore } from "./authStore";

const messages = {
    FRIEND_REQUESTED: { title: "New friend request", description: "sent you a friend request." },
    FRIEND_ACCEPTED: { title: "Friend request accepted", description: "accepted your friend request." },
    FRIEND_REQUEST_DECLINED: { title: "Friend request declined", description: "declined your friend request." },
    FRIEND_REQUEST_CANCELLED: { title: "Friend request cancelled", description: "cancelled their friend request." },
    FRIEND_REMOVED: { title: "Friend removed", description: "removed you from their friends." },
};

export default function FriendNotifications() {
    const queryClient = useQueryClient();
    const token = useAuthStore(state => state.accessToken);
    const userId = useAuthStore(state => state.user?.id);
    const locked = useAuthStore(state => state.user?.isPinLocked);

    useEffect(() => {
        if (!token || userId === undefined || locked) return;

        const controller = new AbortController();
        const toastIds = new Set<string>();
        const isCurrentConnection = () => {
            const state = useAuthStore.getState();
            return !controller.signal.aborted && state.accessToken === token
                && state.user?.id === userId && !state.user.isPinLocked;
        };

        void fetchEventSource(api.getUri({ url: "sse/connect" }), {
            headers: { Accept: "text/event-stream", Authorization: `Bearer ${token}` },
            signal: controller.signal,
            openWhenHidden: true,
            onmessage(event) {
                if (!isCurrentConnection() || !Object.hasOwn(messages, event.event)) return;
                try {
                    const data: unknown = JSON.parse(event.data);
                    if (!data || typeof data !== "object" || !("actorId" in data) || !("username" in data)
                        || typeof data.actorId !== "number" || !Number.isSafeInteger(data.actorId)
                        || data.actorId <= 0 || typeof data.username !== "string" || !data.username.trim()) return;

                    const message = messages[event.event as keyof typeof messages];
                    void queryClient.invalidateQueries({ queryKey: ["friends", userId] });
                    const toastId = toast.add({
                        title: message.title,
                        description: `${data.username} ${message.description}`,
                        type: "info",
                        onRemove: () => { toastIds.delete(toastId); },
                    });
                    toastIds.add(toastId);
                } catch {
                    return;
                }
            },
            async onopen(response) {
                if (!isCurrentConnection()) return;
                if (!response.ok) {
                    const data = await response.json().catch(() => null);
                    if (!isCurrentConnection()) return;
                    if (response.status === 401 && data?.error === "TOKEN_EXPIRED") {
                        await useAuthStore.getState().restoreSession();
                        throw new Error("TOKEN_EXPIRED");
                    }
                    throw new Error(`HTTP_ERROR_${response.status}`);
                }
                if (response.headers.get("content-type")?.split(";")[0].trim() !== "text/event-stream") {
                    throw new Error("INVALID_CONTENT_TYPE");
                }
                // Refresh missed friendship changes when the stream reconnects.
                void queryClient.invalidateQueries({ queryKey: ["friends", userId] });
            },
            onclose() {
                throw new Error("SSE connection closed unexpectedly");
            },
            onerror(error) {
                if (!isCurrentConnection() || ["HTTP_ERROR_401", "HTTP_ERROR_403", "INVALID_CONTENT_TYPE"].includes(error.message)) {
                    throw error;
                }
                return 1000;
            },
        }).catch(() => { controller.abort(); });

        return () => {
            controller.abort();
            toastIds.forEach(id => toast.close(id));
            toastIds.clear();
        };
    }, [queryClient, token, userId, locked]);

    return null;
}
