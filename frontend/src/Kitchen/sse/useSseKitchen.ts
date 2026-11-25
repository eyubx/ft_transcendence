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
        });

        return () => controller.abort();
    }, [queryClient, token]);
}
