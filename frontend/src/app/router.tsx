
// import { Profile } from  "@/accounts/Profile";
import { Menu } from "@/menu/components/Menu";
import { createBrowserRouter, Navigate, Outlet } from "react-router";
import TerminalLayout from "@/cashier/TerminalLayout.tsx";
import ErrorRouter from "@/cashier/errorRouter/ErrorRouter.tsx";
import NotificationPage from "@/cashier/components/notificationPage.tsx";
import Tables from "@/cashier/Tables/tables";
import Orders from "@/cashier/orders/orders";
import OrderType from "@/menu/components/OrderType";
import TableActivity from "@/menu/components/TablesActivity";
import accountsRoutes from "@/accounts/routes";
import StockLayout from "../stock/StockLayout";
import Dashboard from "@/stock/pages/Dashboard";
import Inventory from "@/stock/pages/Inventory";
import Movements from "@/stock/pages/Movements";
import Analytics from "@/stock/pages/Analytics";
import { requireRole } from "@/guards/requireRole";
import { useAuthStore } from "@/accounts/authStore";

const router = createBrowserRouter([
	{
		path: "/accounts",
		// element: <Test />,
		children: [
			{ index: true, element: <>ksjsjsdj</> },
			// { path: "profile", element: <Profile /> }
		]
	},
	{
		path: "/menu",
		children: [
			{ index: true,Component: OrderType },
			{ path: "tables", Component: TableActivity },
			{ path: "products", Component: Menu }
		]

	},

	{
		path: "cashier",
		element: < TerminalLayout />,
		// loader: usersLoader,
		errorElement: <ErrorRouter />, // <-- React Router renders this if the loader fails
		children: [
			{ index: true, element: <>Cashier Home</> },
			{ path: "notification", element: <NotificationPage /> },
			{ path: "orders", element: <Orders /> },
			{
				path: "tables", element: <Outlet />,
				children: [
					{ index: true, element: <Tables /> },
					{ path: ":tableId", element: <>Daynamic</> },
				]
			},
			{ path: "reports", element: <>Reports</> }
		]
	},
  ...accountsRoutes,
  { index: true, element: <Navigate to={"/accounts/switch"} /> },
  {
    path: "/errorpage", element: <ErrorRouter />
  },
  {
    path: "/forbidden", element: <ErrorRouter status={403} message="Forbidden" />,
  },
  {
    errorElement: <Navigate to={"/errorpage"} />, 
    children: [
      ...accountsRoutes,
      {
        path: "/menu",
        loader: requireRole(),
        element: <Menu />,

      },
      {
        path: "cashier",
        element: <TerminalLayout />,
        loader: requireRole(["MANAGER", "CASHIER"]),
        errorElement: <ErrorRouter />, // <-- React Router renders this if the loader fails
        children: [
          { index: true, element: <>Cashier Home</> },
          { path: "notification", element: <NotificationPage /> },
          { path: "orders", element: <Orders /> },
          {
            path: "tables",
            element: <Outlet />,
            children: [
              { index: true, element: <Tables /> },
              { path: ":tableId", element: <>Daynamic</> },
            ],
          },
          { path: "reports", element: <>Reports</> },
        ],
      },
      {
        path: "stock",
        loader: requireRole(["MANAGER"]),
        element: <StockLayout />,
        errorElement: <ErrorRouter />,
        children: [
          {
            index: true,
            element: <Navigate to="dashboard" replace />,
          },
          {
            path: "dashboard",
            element: <Dashboard />,
          },
          {
            path: "inventory",
            element: <Inventory />,
          },
          {
            path: "movements",
            element: <Movements />,
          },
          {
            path: "analytics",
            element: <Analytics />,
          },
          // {
          //   path: "settings",
          //   element: <Settings />,
          // },
        ],
      },
    ]
  }]);


useAuthStore.subscribe((s, prev) => {

  const path = router.state.location.pathname;

  console.log("running useAuthStore.subscribe", path, s, prev);
  if (prev.status === "authenticated" && s.status === "unauthenticated") {
    if (path !== "/accounts/switch") router.navigate("/accounts/switch", { replace: true });
    return ;
  }
  if (s.user?.isPinLocked && !prev.user?.isPinLocked ) {
    const target = `/accounts/${s.user.id}/unlock`;
    if (path !== target) {
      router.navigate(target, { replace: true });
    }
  }
});

export default router;
