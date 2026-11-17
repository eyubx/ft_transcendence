import { Button } from "@base-ui/react";
import { api } from '@/app/lib/http';
import { Outlet, useNavigate } from "react-router";
import { useOrder } from "../store/useOrder";
function OrderType() {
    const { dinIn, takeAway } = useOrder();
    const navigate = useNavigate();
    const takeAwaySession = async () => {
        try {
            const res = await api.post(`/menu/tables/session`);
            localStorage.setItem('sessionId', res.data);

        } catch (error) {
            console.error(error);
        }
    }
    return (
        <div className="w-screen h-screen bg-orange-50 flex items-center justify-center  gap-10">
            <Button onClick={() => { navigate("/menu/tables"); dinIn(); }} className="border bg-orange-700 text-white  p-8 w-1/4 font-semibold text-4xl rounded-2xl">Din In</Button>
            <Button onClick={() => { navigate("/menu/products"); takeAway(); takeAwaySession(); }} className="border text-white bg-green-500 p-8 w-1/4 font-semibold text-4xl rounded-2xl">Take Away</Button>
            <Outlet />
        </div>
    );
}

export default OrderType;