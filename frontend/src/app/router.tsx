import { createBrowserRouter, Navigate, Outlet } from "react-router";
import Test from "@/accounts/Test";
import { Profile } from "@/accounts/Profile";
import { Menu } from "@/menu/components/menu";
import TerminalLayout from "@/cashier/TerminalLayout.tsx";
import ErrorRouter from "@/cashier/errorRouter/ErrorRouter.tsx";
import NotificationPage from "@/cashier/components/notificationPage.tsx";
import Tables from "@/cashier/Tables/tables";
import Orders from "@/cashier/orders/orders";
// import { usersLoader } from "@/cashier/components/cashierName";
import { StockLayout } from "@/stock/StockLayout";
import StockDashboard from "@/stock/pages/StockDashboard";
import StockInventory from "@/stock/pages/StockInventory";
import StockMovements from "@/stock/pages/StockMovements";
import StockAnalytics from "@/stock/pages/StockAnalytics";

// export function TableIndex () {

// 	let params = useParams();
//   return <div>Table Index {params.tableId}</div>;
// }

const router = createBrowserRouter([
  {
    path: "/accounts",
    element: <Test />,
    children: [
      { index: true, element: <>ksjsjsdj</> },
      { path: "profile", element: <Profile /> },
    ],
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
        element: <div className="p-6">Stock Dashboard</div>,
      },
    ],
  },
  // {
  //   path: "stock",
  //   element: <StockLayout />,
  //   errorElement: <ErrorRouter />,
  //   children: [
  //     {
  //       index: true,
  //       element: <Navigate to="dashboard" replace />,
  //     },
  //     {
  //       path: "dashboard",
  //       element: <StockDashboard />,
  //     },
  //     {
  //       path: "inventory",
  //       element: <StockInventory />,
  //     },
  //     {
  //       path: "movements",
  //       element: <StockMovements />,
  //     },
  //     {
  //       path: "analytics",
  //       element: <StockAnalytics />,
  //     },
  //   ],
  // },
]);

export default router;
