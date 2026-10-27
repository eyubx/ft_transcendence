import { createBrowserRouter, Navigate, Outlet } from "react-router";
import { Menu } from "@/menu/components/menu";
import TerminalLayout from "@/cashier/TerminalLayout.tsx";
import ErrorRouter from "@/cashier/errorRouter/ErrorRouter.tsx";
import NotificationPage from "@/cashier/components/notificationPage.tsx";
import Tables from "@/cashier/Tables/tables";
import Orders from "@/cashier/orders/orders";
import accountsRoutes from "@/accounts/routes";
// import { usersLoader } from "@/cashier/components/cashierName";
import StockDashboard from "@/stock/pages/StockDashboard";
import StockInventory from "@/stock/pages/StockInventory";
import StockMovements from "@/stock/pages/StockMovements";
import StockAnalytics from "@/stock/pages/StockAnalytics";
import StockLayout from "../stock/StockLayout";
import StockSettings from "@/stock/pages/StockSettings";

import StockLayout from "../stock/StockLayout";
//import StockSettings from "@/stock/pages/Settings";
import Dashboard from "@/stock/pages/Dashboard";
import Inventory from "@/stock/pages/Inventory";
import Movements from "@/stock/pages/Movements";
import Analytics from "@/stock/pages/Analytics";

// export function TableIndex () {

// 	let params = useParams();
//   return <div>Table Index {params.tableId}</div>;
// }

const router = createBrowserRouter([
  ...accountsRoutes,
  {
    path: "/errorpage", element: <>ERROR PAGE TEST</>
  },
  {
    path: "/menu",
    element: <Menu />,
  },
  {
    path: "cashier",
    element: <TerminalLayout />,
    // loader: usersLoader,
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
]);

export default router;
