import { Button } from "@base-ui/react";
import { api } from '@/app/lib/http';
import { Outlet, useNavigate } from "react-router";
import { useOrder } from "../store/useOrder";
import { useMutation } from "@tanstack/react-query";
function OrderType() {
    const { dinIn, takeAway } = useOrder();
    const navigate = useNavigate();
    const { mutateAsync } = useMutation({
        mutationFn: async () => {
            const res = await api.post(`/menu/tables/session`);
            return res.data;
        }
    })

    const takeAwaySession = async () => {
        try {
            const sessionId = await mutateAsync();

            localStorage.setItem('sessionId', sessionId);
            navigate("/menu/products");
            takeAway();
        } catch (error) {
            console.log(error);
        }
    }
    return (
        <div className="w-screen h-screen bg-orange-50 flex items-center sm:text-xl md:text-2xl lg:text-4xl justify-center  gap-10">
            <Button onClick={() => { navigate("/menu/tables"); dinIn(); }} className="border bg-orange-700 text-white  p-8 w-1/4 font-semibold rounded-2xl">Din In</Button>
            <Button onClick={takeAwaySession} className="border text-white bg-green-500 p-8 w-1/4 font-semibold rounded-2xl">Take Away</Button>
            <Outlet />
        </div>
    );
}

export default OrderType;