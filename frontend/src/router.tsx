import { createBrowserRouter, Outlet } from "react-router-dom";

import { Profile } from "@/accounts/Profile";
import Test from "@/accounts/Test";
import { Menu } from "@/menu/components/menu";

import Tables from "@/cashier/Tables/tables";
import TerminalLayout from "@/cashier/TerminalLayout";
import NotificationPage from "@/cashier/components/notificationPage";
import ErrorRouter from "@/cashier/errorRouter/ErrorRouter";
import Orders from "@/cashier/orders/orders";

import StockLayout from "@/stock/src/components/layout/StockLayout";
import AccountsPage from "@/stock/src/pages/Accounts/AccountPage";
import DashboardPage from "@/stock/src/pages/Dashboard/DashboardPage";
import InventoryPage from "@/stock/src/pages/Inventory/InventoryPage";
import MovementsPage from "@/stock/src/pages/Movements/MovementsPage";
import ReportsPage from "@/stock/src/pages/Reports/ReportsPage";

const router = createBrowserRouter([
  {
    path: "/accounts",
    element: <Test />,
    children: [
      {
        index: true,
        element: <>Accounts Home</>,
      },
      {
        path: "profile",
        element: <Profile />,
      },
    ],
  },

  {
    path: "/menu",
    element: <Menu />,
  },

  {
    path: "/cashier",
    element: <TerminalLayout />,
    errorElement: <ErrorRouter />,
    children: [
      {
        index: true,
        element: <>Cashier Home</>,
      },
      {
        path: "notification",
        element: <NotificationPage />,
      },
      {
        path: "orders",
        element: <Orders />,
      },
      {
        path: "tables",
        element: <Outlet />,
        children: [
          {
            index: true,
            element: <Tables />,
          },
          {
            path: ":tableId",
            element: <>Dynamic</>,
          },
        ],
      },
      {
        path: "reports",
        element: <>Reports</>,
      },
    ],
  },

  {
    path: "/stock",
    element: <StockLayout />,
    children: [
      {
        index: true,
        element: <DashboardPage />,
      },
      {
        path: "dashboard",
        element: <DashboardPage />,
      },
      {
        path: "inventory",
        element: <InventoryPage />,
      },
      {
        path: "movements",
        element: <MovementsPage />,
      },
      {
        path: "reports",
        element: <ReportsPage />,
      },
      {
        path: "accounts",
        element: <AccountsPage />,
      },
    ],
  },
]);

export default router;
