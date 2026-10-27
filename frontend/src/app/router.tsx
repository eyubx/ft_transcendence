import { createBrowserRouter, Outlet } from "react-router";
import Test from "@/accounts/Test";
import { Profile } from "@/accounts/Profile";
import { Menu } from "@/menu/components/Menu";
import TerminalLayout from "@/cashier/TerminalLayout.tsx";
import ErrorRouter from "@/cashier/errorRouter/ErrorRouter.tsx";
import NotificationPage from "@/cashier/components/notificationPage.tsx";
import Tables from "@/cashier/Tables/tables";
import Orders from "@/cashier/orders/orders";
import OrderType from "@/menu/components/OrderType";
import TableActivity from "@/menu/components/TablesActivity";
// import { usersLoader } from "@/cashier/components/cashierName";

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
			{ path: "profile", element: <Profile /> }
		]
	},
	{
		path: "/menu",
		children: [
			{ index: true, Component: OrderType },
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
	}

]);

export default router;
