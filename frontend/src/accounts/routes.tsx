import { type RouteObject } from "react-router";
import AccountSwitcher from "./AccountSwitcher";
import Index from "./Index";
import ProfileLayout, { Profile, Settings } from "./Profile";
import Friends from "./Friends";
import Login from "./Login";
import LockScreen from "./LockScreen";
import Onboarding from "./Onboarding";
import { requireRole } from "@/app/guards/requireRole";
import { useAuthStore } from "./authStore";
import AccountNavbar from "./AccountNavbar";

const accountsRoutes: RouteObject[] = [
    {
        path: "/accounts",
        element: <Index />,
        children: [
            { index: true, element: <>Account HOME PAGE</> },
            { path: "login", element: <Login /> },
            { path: "switch", element: <AccountSwitcher /> },
            {
                path: ":id/unlock", element: <LockScreen />, loader: async () => {
                    console.log("running loader...")
                    const { status, user, restoreSession } = useAuthStore.getState();
                    if (status === "loading" || !user) {
                        console.log("Restoring session...")
                        try { await restoreSession(); } catch {  /* now "unauthenticated" */ }
                    }
                    return null;
                }
            },
            { path: "onboarding", element: <Onboarding /> }
        ]

    },
    {
        path: "/profile",
        element: <><AccountNavbar /><ProfileLayout /></>,
        loader: requireRole(),
        children: [
            { index: true, element: <Profile /> },
            { path: ":id", element: <Profile /> },
            { path: "friends", element: <Friends /> },
            { path: "settings", element: <Settings /> }
        ]
    }
];

export default accountsRoutes;
