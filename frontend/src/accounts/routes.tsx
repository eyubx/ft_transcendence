import type { RouteObject } from "react-router";
import AccountSwitcher from "./AccountSwitcher";
import Index from "./Index";
import Login from "./Login";
import LockScreen from "./LockScreen";

const accountsRoutes: RouteObject = {

    path: "/accounts",
        element: <Index />,
        children: [
            { index: true },
            { path: "login", element: <Login /> },
            { path: "switch", element: <AccountSwitcher /> },
            { path: ":id/unlock", element: <LockScreen /> }
    ]

}

export default accountsRoutes;