import { createBrowserRouter } from "react-router";
import Test from "@/accounts/Test";
import { Profile } from "@/accounts/Profile";
import { Menu } from "@/menu/components/menu";

const router = createBrowserRouter([
	{
		path: "/accounts",
		element: <Test />,
		children: [
			{ index: true, element: <>ksjsjsdj</>},
			{ path: "profile", element: <Profile />}
		]
	},
	{
	  path: "/menu",
	  element: <Menu /> ,
 
	},

  ]);

export default router;