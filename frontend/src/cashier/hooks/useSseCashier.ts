import {useEffect} from "react";
import { useQueryClient } from "@tanstack/react-query";
import { useAuthStore } from "@/accounts/authStore";
import { api } from "@/app/lib/http";
import { fetchEventSource } from "@microsoft/fetch-event-source";

export default function useSseCashier() {
    const queryClient = useQueryClient();

    useEffect(() => {
        const ctrl = new AbortController();
        const token = useAuthStore.getState().accessToken;
        fetchEventSource(api.getUri({url: "sse/connect"}), {
            method:'GET',
            headers: {
                Accept:"text/event-stream",
                Authorization: `Bearer ${token}`,
            },
            signal: ctrl.signal,    
            onmessage(event) {
                switch (event.event) {
                    case "ORDER_CREATED":
                        queryClient.invalidateQueries({ queryKey: ["cashier", "orders"] });
                        queryClient.invalidateQueries({ queryKey: ["cashier", "tables"] });
                        break;
                    case "ORDER_STATUS_UPDATE":
                        queryClient.invalidateQueries({ queryKey: ["cashier", "orders"] });
                        queryClient.invalidateQueries({ queryKey: ["cashier", "tables"]});
                        break;
                    case "TABLE_ATTENTION_SOLVED": 
                    case "TABLE_NEEDS_ATTENTION":
                    {
                       queryClient.invalidateQueries({ queryKey: ["cashier", "tables"] });
                        let tableId: unknown;
                        try {
                            tableId = JSON.parse(event.data)?.id;
                        } catch {
                            void queryClient.invalidateQueries({
                                queryKey: ["cashier", "table"],
                            });
                        }
                        if (typeof tableId === "number") {
                            void queryClient.invalidateQueries({
                                queryKey: ["cashier", "table", tableId, "bill"],
                            });
                        }
                        break;
                    }
                    case "TABLE_STATUS_CHANGED": {
                        queryClient.invalidateQueries({ queryKey: ["cashier", "tables"] });
                        let tableId: unknown;
                        try {
                            tableId = JSON.parse(event.data)?.id;
                        } catch {
                            void queryClient.invalidateQueries({
                                queryKey: ["cashier", "table"]
                            });
                        }
                        if (typeof tableId === "number") {
                            void queryClient.invalidateQueries({
                                queryKey: ["cashier", "table", tableId, "bill"],
                            });
                        }
                        break;
                    }
                    case "SESSION_CLOSED":
                    case "ORDER_PAID":
                        queryClient.invalidateQueries({ queryKey: ["cashier"] });
                        break;
                }
            },
            async onopen(response) {
                const contentType = response.headers.get("content-type");
            
                if (!response.ok || !contentType?.startsWith("text/event-stream")) {
                    throw new Error("Invalid SSE response");
                }
            
                void queryClient.invalidateQueries({
                    queryKey: ["cashier"],
                });
            },
            onclose() {
                throw new Error("SSE connection closed unexpectedly");
            },
            onerror(err) {
                console.error("SSE error:", err);
                return 3000;
            }
        })
        return () => {
            ctrl.abort();
        };
    }, [queryClient])
} 