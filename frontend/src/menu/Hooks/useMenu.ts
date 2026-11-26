import { useEffect } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { useAuthStore } from "@/accounts/authStore";
import { api } from "@/app/lib/http";
import { fetchEventSource } from "@microsoft/fetch-event-source";

type OrderStatusEvent = {
    sessionId: number;
    orderStatusAndIds: OrderStatus[];
};

import { useOrderStatus, type OrderStatus } from "../store/useOrderStatus";
import { useNavigate } from "react-router";
import useOrder from "../store/useOrder";
import { useNavigationStore } from "../store/usenNavigationStore";

export default function useMenu() {
    const queryClient = useQueryClient();
    const token = useAuthStore((state) => state.accessToken);
    const userId = useAuthStore((state) => state.user?.id);
    const navigate = useNavigate();
    useEffect(() => {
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
                        if (String(data.sessionId) === useOrderStatus.getState().sessionId) {
                            data.orderStatusAndIds.forEach(
                                useOrderStatus.getState().updateOrders
                            );
                        }
                        break;
                    }
                    case "TABLE_ATTENTION_SOLVED":
                    case "TABLE_STATUS_CHANGED": {
                        queryClient.invalidateQueries({ queryKey: ["tables"] });
                        break;
                    }
                    case "SESSION_CLOSED": {
                        console.log("wash said")
                        const data: { sessionId: number } = JSON.parse(event.data);
                        console.log("data.sessionId : " , data.sessionId);
                        console.log("useOrderStatus.getState().sessionId : ", useOrderStatus.getState().sessionId);
                        if (String(data.sessionId) !== useOrderStatus.getState().sessionId) break;

                        useOrder.getState().resetorder();
                        useOrderStatus.getState().clearOrders();
                        useOrder.persist.clearStorage();
                        useOrderStatus.persist.clearStorage();
                        useNavigationStore.getState().unBlockNavigation();
                        console.log("isBlocked : " , useNavigationStore.getState().isBlocked);
                        navigate("/accounts/switch");
                        break;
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

                // invalidate queries to refresh data when the SSE connection is established (ila bkhayti za3ma o sf machi obligatoire)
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
        
        }).catch((error) => {
            if (isCurrentConnection()) console.error("SSE connection failed:", error);
        });
        return () => {
            ctrl.abort();
        };
    }, [queryClient, token, userId, navigate]);
}
