import { useEffect } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { fetchEventSource } from "@microsoft/fetch-event-source";
import { useAuthStore } from "@/accounts/authStore";
import { api } from "@/app/lib/http";

export default function useSseKitchen() {
    const queryClient = useQueryClient();
    const token = useAuthStore((state) => state.accessToken);

    useEffect(() => {
        const controller = new AbortController();

        if (!token) return;

        void fetchEventSource(api.getUri({ url: "sse/connect" }), {
            headers: {
                Accept: "text/event-stream",
                Authorization: `Bearer ${token}`,
            },
            signal: controller.signal,
            openWhenHidden: true,
            onmessage(event) {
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

                if (!response.ok) {

                    const data = await response.json().catch(() => null);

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

                // invalidate queries to refresh data when the SSE connection is established (ila bkhayti za3ma o sf machi obligatoire)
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
                if (
                    error.message === "HTTP_ERROR_401" ||
                    error.message === "HTTP_ERROR_403" ||
                    error.message === "INVALID_CONTENT_TYPE"
                ) {
                    throw error;
                }

                return 1000;
            }

        });

        return () => controller.abort();
    }, [queryClient, token]);
}
