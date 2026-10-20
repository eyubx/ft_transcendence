import { Button } from "@base-ui/react";
function OrderType() {
    return (

        <div className="w-screen h-screen bg-orange-50 flex items-center justify-center  gap-10">
            <Button className="border hover:bg-orange-700 text-white bg-green-500 p-8 w-1/4 font-semibold text-4xl rounded-2xl">Din In</Button>
            <Button className="border hover:bg-orange-700 text-white bg-green-500 p-8 w-1/4 font-semibold text-4xl rounded-2xl">Take Away</Button>
        </div>
    );
}

export default OrderType;