import { Navigate, type RouteObject } from "react-router";
import AccountSwitcher from "./AccountSwitcher";
import Index from "./Index";
import Login from "./Login";
import LockScreen from "./LockScreen";
import { CashierPage, ChefPage, ManagerPage, WaiterPage } from "./ExampleProtectedRoutes";
import Onboarding from "./Onboarding";
import { requireRole } from "@/guards/requireRole";

const accountsRoutes: RouteObject[] = [
    {
        path: "/accounts",
        element: <Index />,
        children: [
            { index: true, element: <>Account HOME PAGE</> },
            { path: "login", element: <Login /> },
            { path: "switch", element: <AccountSwitcher /> },
            { path: ":id/unlock", element: <LockScreen /> },
            { path: "onboarding", element: <Onboarding /> }
        ]

    },
    {
        path: "/permissions",
        element: <Index />,
        children: [
            { index: true, element: <Navigate to={'waiter'} /> },
            { path: "waiter", element: <WaiterPage />, loader: requireRole(["MANAGER", "WAITER"]) },
            { path: "manager", element: <ManagerPage />, loader: requireRole(["MANAGER"]) },
            { path: "chef", element: <ChefPage />, loader: requireRole(["MANAGER", "CHEF"]) },
            { path: "cashier", element: <CashierPage />, loader: requireRole(["MANAGER", "CHEF"]) }
        ]
    }
];

export default accountsRoutes;