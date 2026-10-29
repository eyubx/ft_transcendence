import { Button } from "@base-ui/react";

import { Outlet, useNavigate } from "react-router";
import { useOrderItem } from "./store/countstore";
function OrderType() {  
    const {dinIn, takeAway} = useOrderItem();
    const navigate = useNavigate();
    return (

        <div className="w-screen h-screen bg-orange-50 flex items-center justify-center  gap-10">
            <Button onClick={() => {navigate("/menu/tables") ; dinIn()}} className="border hover:bg-orange-700 text-white bg-green-500 p-8 w-1/4 font-semibold text-4xl rounded-2xl">Din In</Button>
            <Button onClick={() => {navigate("/menu/products") ; takeAway()}} className="border hover:bg-orange-700 text-white bg-green-500 p-8 w-1/4 font-semibold text-4xl rounded-2xl">Take Away</Button>
            <Outlet/>
        </div>
    );
}

export default OrderType;