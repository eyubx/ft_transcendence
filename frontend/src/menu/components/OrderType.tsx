import { Button } from "@base-ui/react";

import { useNavigate } from "react-router";
function OrderType() {
    const navigate = useNavigate();
    return (

        <div className="w-screen h-screen bg-orange-50 flex items-center justify-center  gap-10">
            <Button onClick={() => navigate("/menu/tables")} className="border hover:bg-orange-700 text-white bg-green-500 p-8 w-1/4 font-semibold text-4xl rounded-2xl">Din In</Button>
            <Button onClick={() => navigate("/menu/products")} className="border hover:bg-orange-700 text-white bg-green-500 p-8 w-1/4 font-semibold text-4xl rounded-2xl">Take Away</Button>
        </div>
    );
}

export default OrderType;