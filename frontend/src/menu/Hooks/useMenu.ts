// import { useAuthStore } from "@/accounts/authStore";
// import { api } from "@/app/lib/http";
// import { fetchEventSource } from "@microsoft/fetch-event-source";
// import { useQueryClient } from "@tanstack/react-query";
// import { useEffect, useId } from "react";

// export default function useMenu() {
//     const queryClient = useQueryClient();
//     const token = useAuthStore((state) => state.accessToken);
//     const userId = useAuthStore((state) => state.user?.id);
//     useEffect(() => {
//         if (!useId || !token) return;

//         const ctrl = new AbortController();
//         const isCurrentConnection = () => !ctrl.signal.aborted &&
//             useAuthStore.getState().user?.id === userId &&
//             useAuthStore.getState().accessToken === token;
//         fetchEventSource(api.getUri({ url: "/sse/connect" }), {

//             method: 'GET',
//             headers: {
//                 Accept: "text/event-stream",
//                 Authorization: `Bearer ${token}`,
//             },
//             signal: ctrl.signal,
//             openWhenHidden: true,
//             onmessage(event) {
//                 if (!isCurrentConnection()) return;
//                 switch (event.event) {
//                     case "ORDER_CREATED":
//                         console.log("ORDER_CREATED")
//                         break;
//                     case "ORDER_STATUS_UPDATE":
//                         queryClient.invalidateQueries({ queryKey: ["cashier", "orders"] });
//                         queryClient.invalidateQueries({ queryKey: ["cashier", "tables"] });
//                         break;
//                     case "TABLE_ATTENTION_SOLVED": // i have to refetch from tables 
//                         console.log("TABLE_ATTENTION_SOLVED")
//                         break;
//                     case "TABLE_STATUS_CHANGED": // i have refetch tables
//                         console.log("TABLE_STATUS_CHANGED")
//                         break;
//                     case "SESSION_CLOSED": // i have to navigate to the login page
//                         console.log("SESSION_CLOSED")
//                         break;
//                 }
//             },
//             onclose() {
//                 throw new Error("SSE connection closed unexpectedly");
//             },
//             onerror(err) {
//                 console.error("SSE error:", err);
//                 return 3000;
//             }
//         }).catch((error) => console.error("SSE connection faild : ", error));
//     })
// }