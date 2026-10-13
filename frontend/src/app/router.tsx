import { createBrowserRouter, Outlet } from "react-router";
import Index from "@/accounts/Index";
import { Menu } from "@/menu/components/menu";
import TerminalLayout from "@/cashier/TerminalLayout.tsx";
import ErrorRouter from "@/cashier/errorRouter/ErrorRouter.tsx";
import NotificationPage from "@/cashier/components/notificationPage.tsx";
import Tables from "@/cashier/Tables/tables";
import Orders from "@/cashier/orders/orders";
import Login from "@/accounts/Login";
import AccountSwitcher from "@/accounts/AccountSwitcher";
// import { usersLoader } from "@/cashier/components/cashierName";

// export function TableIndex () {

// 	let params = useParams();
//   return <div>Table Index {params.tableId}</div>;
// }

const router = createBrowserRouter([
	{
		path: "/accounts",
		element: <Index />,
		children: [
			{ index: true, element: <>ksjsjsdj</>},
			{ path: "login", element: <Login />},
			{ path: "switch", element: <AccountSwitcher />}
		]
	},
	{
	  path: "/menu",
	  element: <Menu /> ,
 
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
				{ path: "tables", element: <Outlet />, 
					children: [
						{ index: true, element: <Tables/> },
						{ path: ":tableId", element: <>Daynamic</> },
					]
				},
				{ path: "reports", element: <>Reports</> }
			]
		}

  ]);

export default router;