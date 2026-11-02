import { Navigate, type RouteObject } from "react-router";
import AccountSwitcher from "./AccountSwitcher";
import Index from "./Index";
import Login from "./Login";
import LockScreen from "./LockScreen";
import { CashierPage, ChefPage, ManagerPage, WaiterPage } from "./ExampleProtectedRoutes";
import Onboarding from "./Onboarding";
import { requireRole } from "@/guards/requireRole";
import { useAuthStore } from "./authStore";

const accountsRoutes: RouteObject[] = [
    {
        path: "/accounts",
        element: <Index />,
        children: [
            { index: true, element: <>Account HOME PAGE</> },
            { path: "login", element: <Login /> },
            { path: "switch", element: <AccountSwitcher /> },
            {
                path: ":id/unlock", element: <LockScreen />, loader: async ({ params }) => {
                    console.log("running loader...")
                    const { status, user, restoreSession } = useAuthStore.getState();
                    if (status === "loading" || !user) {
                        console.log("Restoring session...")
                        try { await restoreSession(Number(params.id)); } catch {  /* now "unauthenticated" */ }
                    }
                    return null;
                }
            },
            { path: "onboarding", element: <Onboarding /> }
        ]

    },
    {
        path: "/permissions",
        element: <Index />,
        children: [
            { index: true, element: <Navigate to={'waiter'} /> },
            { path: "waiter", element: <WaiterPage />, loader: requireRole() },
            { path: "manager", element: <ManagerPage />, loader: requireRole(["MANAGER"]) },
            { path: "chef", element: <ChefPage />, loader: requireRole(["MANAGER", "CHEF"]) },
            { path: "cashier", element: <CashierPage />, loader: requireRole(["MANAGER", "CHEF"]) }
        ]
    }
];

export default accountsRoutes;