import { useEffect } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { fetchEventSource } from "@microsoft/fetch-event-source";
import { useAuthStore } from "@/accounts/authStore";
import { api } from "@/app/lib/http";
import { toast } from "@/app/components/ui/toast";

export default function useSseKitchen() {
    const queryClient = useQueryClient();
    const token = useAuthStore((state) => state.accessToken);
    const userId = useAuthStore((state) => state.user?.id);

    useEffect(() => {
        const controller = new AbortController();

        if (!token || userId === undefined) return;

        const isCurrentConnection = () =>
            !controller.signal.aborted &&
            useAuthStore.getState().user?.id === userId &&
            useAuthStore.getState().accessToken === token;

        void fetchEventSource(api.getUri({ url: "sse/connect" }), {
            headers: {
                Accept: "text/event-stream",
                Authorization: `Bearer ${token}`,
            },
            signal: controller.signal,
            openWhenHidden: true,
            onmessage(event) {
                if (!isCurrentConnection()) return;
                if (event.event === "DELETE_PRODUCT") {
                    try {
                        const product = JSON.parse(event.data) as {
                            productId: number;
                            title: string;
                        } | null;
                        if (!product || typeof product.productId !== "number" || typeof product.title !== "string") return;

                        toast.add({
                            title: "Menu updated",
                            description: `"${product.title}" has been removed from the menu.`,
                            type: "info",
                        });
                    } catch {
                        return;
                    }
                }

                if (event.event === "ORDER_CREATED" ||
                    event.event === "ORDER_STATUS_UPDATE") {
                    void Promise.all([
                        queryClient.invalidateQueries({ queryKey: ["New Orders"] }),
                        queryClient.invalidateQueries({ queryKey: ["Accepted Orders"] }),
                        queryClient.invalidateQueries({ queryKey: ["Finished Orders"] }),
                    ]);
                }
            },
            async onopen(response) {
                if (!isCurrentConnection()) return;

                if (!response.ok) {

                    const data = await response.json().catch(() => null);
                    if (!isCurrentConnection()) return;

                    if (response.status === 401 && data?.error === "TOKEN_EXPIRED")
                    {
                        await useAuthStore.getState().restoreSession();

                        throw new Error("TOKEN_EXPIRED");
                    }

                    throw new Error(`HTTP_ERROR_${response.status}`);
                }

                const contentType = response.headers.get("content-type");

                if (contentType?.split(";")[0].trim() !== "text/event-stream") {
                    throw new Error("INVALID_CONTENT_TYPE");
                }

                void Promise.all([
                        queryClient.invalidateQueries({ queryKey: ["New Orders"] }),
                        queryClient.invalidateQueries({ queryKey: ["Accepted Orders"] }),
                        queryClient.invalidateQueries({ queryKey: ["Finished Orders"] }),
                    ]);
            },
            onclose() {
                throw new Error("SSE connection closed unexpectedly");
            },
            onerror(error) {
                if (!isCurrentConnection()) throw error;
                if (
                    error.message === "HTTP_ERROR_401" ||
                    error.message === "HTTP_ERROR_403" ||
                    error.message === "INVALID_CONTENT_TYPE"
                ) {
                    throw error;
                }

                return 1000;
            }

        }).catch(() => { controller.abort()});

        return () => controller.abort();
    }, [queryClient, token, userId]);
}
