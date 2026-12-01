import { Navigate, type RouteObject } from "react-router";
import AccountSwitcher from "./AccountSwitcher";
import Index from "./Index";
import ProfileLayout, { Profile, Settings } from "./Profile";
import Friends from "./Friends";
import Login from "./Login";
import Signup from "./Signup";
import LockScreen from "./LockScreen";
import Onboarding from "./Onboarding";
import { requireRole } from "@/app/guards/requireRole";
import { useAuthStore } from "./authStore";
import AccountNavbar from "./AccountNavbar";
import LegalFooter from "@/app/components/LegalFooter";

const accountsRoutes: RouteObject[] = [
    {
        path: "/accounts",
        element: <Index />,
        children: [
            { index: true, element: <Navigate to={'/accounts/login'} /> },
            { path: "login", element: <Login /> },
            { path: "signup", element: <Signup /> },
            { path: "switch", element: <AccountSwitcher /> },
            {
                path: ":id/unlock", element: <LockScreen />, loader: async () => {
                    const { status, user, restoreSession } = useAuthStore.getState();
                    if (status === "loading" || !user) {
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
        element: <div className="min-h-dvh flex flex-col bg-[#F8FAFC]"><AccountNavbar /><ProfileLayout /><LegalFooter /></div>,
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
