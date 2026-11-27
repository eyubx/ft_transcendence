
import { createBrowserRouter, Navigate, Outlet } from "react-router";
import { Menu } from "@/menu/components/Menu";
import TerminalLayout from "@/cashier/TerminalLayout.tsx";
import ErrorRouter from "@/cashier/errorRouter/ErrorRouter.tsx";
import Tables from "@/cashier/Tables/tables";
import Orders from "@/cashier/orders/orders";
import accountsRoutes from "@/accounts/routes";
import OrderType from "@/menu/components/OrderType";
import TableActivity from "@/menu/components/TablesActivity";
// import { usersLoader } from "@/cashier/components/cashierName";
import StockLayout from "../stock/StockLayout";
//import StockSettings from "@/stock/pages/Settings";
import Dashboard from "@/stock/pages/Dashboard";
import Inventory from "@/stock/pages/Inventory";
import Movements from "@/stock/pages/Movements";
import Analytics from "@/stock/pages/Analytics";
import Users from "@/stock/pages/Users";
import { requireRole } from "@/app/guards/requireRole";
import { useAuthStore } from "@/accounts/authStore";
import { Reports } from "@/cashier/reports/reports";
import { Kitchen } from "@/Kitchen/kitchen";
import ProductManager from "@/stock/pages/ProductManager";
import MenuLayout from "@/menu/components/Menulayout";
import PrivacyPolicy from "@/privacy-policy/privacy-policy";
import TermsOfService from "@/terms-of-service/terms-of-service";
import { DineInGuard, NoSessionGuard, SessionGuard } from "@/menu/guards/RouteGuards";



const router = createBrowserRouter([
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
        element: <MenuLayout />,
        children: [
          {
            element: <NoSessionGuard />,
            children: [
              {
                index: true,
                element: <OrderType />
              },
              {
                element: <DineInGuard />,
                children: [
                  {
                    path: "tables",
                    element: <TableActivity />
                  }
                ]
              }
            ]
          },
          {
            element: <SessionGuard />,
            children: [
              {
                path: "products",
                element: <Menu />
              }
            ]
          }
        ]
      },
      {
        path: "cashier",
        element: <TerminalLayout />,
        loader: requireRole(["MANAGER", "CASHIER"]),
        errorElement: <ErrorRouter />, // <-- React Router renders this if the loader fails
        children: [
          { index: true, element: <Navigate to="orders" replace /> },
          { path: "orders", element: <Orders /> },
          {
            path: "tables",
            element: <Outlet />,
            children: [
              { index: true, element: <Tables /> },
              { path: ":tableId", element: <>Daynamic</> },
            ],
          },
          { path: "reports", element: <Reports /> },
        ],
      },
      {
        path: "stock",
        loader: requireRole(["MANAGER", "CHEF"]),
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
            path: "products",
            element: <ProductManager />
          },
          {
            path: "movements",
            element: <Movements />,
          },
          {
            path: "analytics",
            element: <Analytics />,
          },
          {
            path: "users",
            element: <Users />
          }
          // {
          //   path: "settings",
          //   element: <Settings />,
          // },
        ],
      },
      {
        path: "kitchen",
        loader: requireRole(["MANAGER", "CHEF"]),
        element: <Kitchen />
      },
      {
        path: "privacy-and-policy",
        element: <PrivacyPolicy />
      },
      {
        path: "terms-of-service",
        element: <TermsOfService />
      }
    ]
  }]);


useAuthStore.subscribe((s, prev) => {

  const path = router.state.location.pathname;

  if (prev.status === "authenticated" && s.status === "unauthenticated") {
    if (path !== "/accounts/switch") router.navigate("/accounts/switch", { replace: true });
    return;
  }
  if (s.user?.isPinLocked && !prev.user?.isPinLocked) {
    const target = `/accounts/${s.user.id}/unlock`;
    if (path !== target) {
      router.navigate(target, { replace: true });
    }
  }
});

export default router;
