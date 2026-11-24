import { useEffect } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { useAuthStore } from "@/accounts/authStore";
import { api } from "@/app/lib/http";
import { fetchEventSource } from "@microsoft/fetch-event-source";

type OrderStatus = {
    orderId: number;
    status: string;
};

type OrderStatusEvent = {
    sessionId: number;
    orderStatusAndIds: OrderStatus[];
};

import { useOrderStatus } from "../store/useOrderStatus";
import { useControleTable } from "@/cashier/store/useControleTable";
import { useNavigate } from "react-router";
import useOrder from "../store/useOrder";

export default function useMenu() {
    console.log("usemenu");
    const queryClient = useQueryClient();
    const token = useAuthStore((state) => state.accessToken);
    const userId = useAuthStore((state) => state.user?.id);
const navigate = useNavigate();
    useEffect(() => {
        console.log("usemenu");

        if (!token || !userId) return;

        const ctrl = new AbortController();
        const isCurrentConnection = () => !ctrl.signal.aborted
            && useAuthStore.getState().user?.id === userId
            && useAuthStore.getState().accessToken === token;

        fetchEventSource(api.getUri({ url: "sse/connect" }), {
            method: 'GET',
            headers: {
                Accept: "text/event-stream",
                Authorization: `Bearer ${token}`,
            },
            signal: ctrl.signal,
            openWhenHidden: true,
            onmessage(event) {
                if (!isCurrentConnection()) return;

                switch (event.event) {
                    case "ORDER_CREATED":
                    case "ORDER_STATUS_UPDATE": {
                        const data: OrderStatusEvent = JSON.parse(event.data);
                        useOrderStatus
                            .getState()
                            .updateOrders(data.orderStatusAndIds);

                        break;
                    }
                    case "TABLE_ATTENTION_SOLVED":
                    case "TABLE_STATUS_CHANGED": {
                        queryClient.invalidateQueries({ queryKey: ["tables"] });
                        break;
                    }
                    case "SESSION_CLOSED":

                        navigate("/accounts/switch");
                        useOrder.persist.clearStorage();
                        useOrderStatus.persist.clearStorage();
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
    }, [queryClient, token, userId]);
}
