import type { RouteObject } from "react-router";
import AccountSwitcher from "./AccountSwitcher";
import Index from "./Index";
import Login from "./Login";
import LockScreen from "./LockScreen";
import { CashierPage, ChefPage, ManagerPage, WaiterPage } from "./ExampleProtectedRoutes";
import Onboarding from "./Onboarding";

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
        children: [
            { index: true, element: <WaiterPage /> },
            { path: "manager", element: <ManagerPage /> },
            { path: "chef", element: <ChefPage /> },
            { path: "cashier", element: <CashierPage /> }
        ]
    }
];

export default accountsRoutes;