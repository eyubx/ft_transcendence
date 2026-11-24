import {useEffect} from "react";
import { useQueryClient } from "@tanstack/react-query";
import { useAuthStore } from "@/accounts/authStore";
import { api } from "@/app/lib/http";
import { fetchEventSource } from "@microsoft/fetch-event-source";
import { useToastNotification } from "../store/useToastNotification";
import type { OrderStatusAndId } from "../interface/orderStatusAndId";
import { da } from "zod/v4/locales";

const orderStatuses = new Set(["IDLE", "PREPARING", "FAILED", "PREPARED", "SERVED", "PAID", "UNKNOWN"]);

function readOrderNotification(order: unknown): OrderStatusAndId | null {
    if (typeof order !== "object" || order === null
        || !("orderId" in order) || typeof order.orderId !== "number"
        || !Number.isSafeInteger(order.orderId) || order.orderId <= 0
        || !("message" in order) || typeof order.message !== "string" || !order.message.trim()
        || !("status" in order) || typeof order.status !== "string" || !orderStatuses.has(order.status)
        || !("type" in order) || (order.type !== "DINE_IN" && order.type !== "TAKEAWAY")) {
        return null;
    }

    return {
        orderId: order.orderId,
        message: order.message,
        status: order.status as OrderStatusAndId["status"],
        type: order.type,
        tableName: "tableName" in order && typeof order.tableName === "string" ? order.tableName : null,
    };
}

function readOrderNotifications(eventData: string): OrderStatusAndId[] {
    try {
        const payload: unknown = JSON.parse(eventData);
        const orders: unknown[] = typeof payload === "object" && payload !== null
            && "orderStatusAndIds" in payload && Array.isArray(payload.orderStatusAndIds)
            ? payload.orderStatusAndIds
            : [payload];

        return orders.map(readOrderNotification).filter((order) => order !== null);
    } catch {
        return [];
    }
}

export default function useSseCashier() {
    const queryClient = useQueryClient();
    const addToast = useToastNotification((state) => state.addToast);
    const token = useAuthStore((state) => state.accessToken);
    const userId = useAuthStore((state) => state.user?.id);

    useEffect(() => {
        if (!token || !userId) return;

        const ctrl = new AbortController();
        const isCurrentConnection = () => !ctrl.signal.aborted
            && useAuthStore.getState().user?.id === userId
            && useAuthStore.getState().accessToken === token;

        fetchEventSource(api.getUri({url: "sse/connect"}), {
            method:'GET',
            headers: {
                Accept:"text/event-stream",
                Authorization: `Bearer ${token}`,
            },
            signal: ctrl.signal,
            openWhenHidden: true,
            onmessage(event) {
                if (!isCurrentConnection()) return;

                switch (event.event) {
                    case "ORDER_CREATED":
                    case "ORDER_STATUS_UPDATE":
                        queryClient.invalidateQueries({ queryKey: ["cashier", "orders"] });
                        queryClient.invalidateQueries({ queryKey: ["cashier", "tables"] });
                        readOrderNotifications(event.data).forEach(addToast);
                         console.log("data : " + event.data)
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
                        queryClient.invalidateQueries({ queryKey: ["cashier"] });
                        break;
                    case "ORDER_PAID":
                        queryClient.invalidateQueries({ queryKey: ["cashier"] });
                        readOrderNotifications(event.data).forEach(addToast);
                        break;
                }
            },
            async onopen(response) {
                if (!isCurrentConnection()) return;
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
        }).catch((error) => {
            if (isCurrentConnection()) console.error("SSE connection failed:", error);
        });
        return () => {
            ctrl.abort();
        };
    }, [queryClient, addToast, token, userId]);
}
