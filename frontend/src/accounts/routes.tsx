import type { RouteObject } from "react-router";
import AccountSwitcher from "./AccountSwitcher";
import Index from "./Index";
import Login from "./Login";
import LockScreen from "./LockScreen";
import { CashierPage, ChefPage, ManagerPage, WaiterPage } from "./ExampleProtectedRoutes";

const accountsRoutes: RouteObject[] = [
    {
        path: "/accounts",
        element: <Index />,
        children: [
            { index: true },
            { path: "login", element: <Login /> },
            { path: "switch", element: <AccountSwitcher /> },
            { path: ":id/unlock", element: <LockScreen /> }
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