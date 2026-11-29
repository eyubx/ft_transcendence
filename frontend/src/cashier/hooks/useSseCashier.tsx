import { useEffect } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { useAuthStore } from "@/accounts/authStore";
import { api } from "@/app/lib/http";
import { fetchEventSource } from "@microsoft/fetch-event-source";
import { toast } from "react-toastify";
import ToasetNotification from "../components/common/toasetNotification";
import type { OrderStatusAndId } from "../interface/orderStatusAndId";
import { refreshTableBills } from "../utils/refreshTableBills";

export default function useSseCashier() {
    const queryClient = useQueryClient();
    const token = useAuthStore((state) => state.accessToken);

    useEffect(() => {
        if (!token)
            return;
        const ctrl = new AbortController();


        fetchEventSource(api.getUri({ url: "sse/connect" }), {
            method: 'GET',
            headers: {
                Accept: "text/event-stream",
                Authorization: `Bearer ${token}`,
            },
            signal: ctrl.signal,
            openWhenHidden: true,
            onmessage(event) {
                if (ctrl.signal.aborted) return;

                switch (event.event) {
                    case "ORDER_CREATED":
                    case "ORDER_STATUS_UPDATE":
                        void queryClient.invalidateQueries({ queryKey: ["cashier", "orders"] });
                        void refreshTableBills(queryClient);
                        break;
                    case "TABLE_ATTENTION_SOLVED":
                    case "TABLE_NEEDS_ATTENTION":
                    case "TABLE_STATUS_CHANGED":
                        void refreshTableBills(queryClient);
                        break;
                    case "SESSION_CLOSED":
                    {
                        void Promise.all([
                            refreshTableBills(queryClient),
                            queryClient.invalidateQueries({ queryKey: ["cashier", "orders"] }),
                            queryClient.invalidateQueries({ queryKey: ["cashier", "reports"] }),
                            queryClient.invalidateQueries({ queryKey: ["cashier", "table"],  refetchType: "none" }),
                        ]);
                        break;
                    }
                    case "ORDER_PAID":
                        void queryClient.invalidateQueries({ queryKey: ["cashier", "orders"] });
                        void queryClient.invalidateQueries({ queryKey: ["cashier", "reports"] });
                        void refreshTableBills(queryClient);
                        break;
                }

                if (["ORDER_CREATED", "ORDER_STATUS_UPDATE", "ORDER_PAID"].includes(event.event)) {
                    try {
                        const data = JSON.parse(event.data) as OrderStatusAndId | {
                            orderStatusAndIds: OrderStatusAndId[];
                        };
                        const notifications = "orderStatusAndIds" in data ? data.orderStatusAndIds : [data];
                        for (const notification of notifications) {
                            toast(<ToasetNotification {...notification} />, { containerId: "cashier-orders" });
                        }
                    } catch {
                        return;
                    }
                }
            },
            async onopen(response) {

                if (!response.ok) {

                    const data = await response.json().catch(() => null);

                    if (response.status === 401 && data?.error === "TOKEN_EXPIRED"
                    ) {
                        await useAuthStore.getState().restoreSession();

                        throw new Error("TOKEN_EXPIRED");
                    }

                    throw new Error(`HTTP_ERROR_${response.status}`);
                }

                const contentType = response.headers.get("content-type");

                if (contentType?.split(";")[0].trim() !== "text/event-stream") {
                    throw new Error("INVALID_CONTENT_TYPE");
                }

                await queryClient.invalidateQueries({
                    queryKey: ["cashier"],
                    predicate: ({ queryKey }) => queryKey[1] !== "table" && queryKey[1] !== "tables",
                });
                await refreshTableBills(queryClient);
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

                return 3000;
            }
        }).catch(() => { ctrl.abort()});
        return () => {
            ctrl.abort();
            toast.clearWaitingQueue({ containerId: "cashier-orders" });
            toast.dismiss({ containerId: "cashier-orders" });
        };
    }, [queryClient, token]);
}
