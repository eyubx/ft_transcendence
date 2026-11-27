import { Navigate, Outlet } from "react-router";
import { useOrder } from "../store/useOrder";
import { useOrderStatus } from "../store/useOrderStatus";

export function NoSessionGuard() {
    const session = useOrderStatus((state) => state.sessionId);
    console.log("session : " , session);
    return session
        ? <Navigate to="/menu/products" replace />
        : <Outlet />;
}

export function DineInGuard() {
    const type = useOrder((state) => state.type);
    return type === "DINE_IN"
        ? <Outlet />
        : <Navigate to="/menu" replace />;
}

export function SessionGuard() {
    const session = useOrderStatus((state) => state.sessionId);

    return session 
        ? <Outlet />
        : <Navigate to="/menu" replace />;
}