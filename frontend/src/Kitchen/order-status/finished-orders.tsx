import { useQuery } from "@tanstack/react-query";
import {TabsContent} from "@/app/components/ui/tabs";
import {OrderCard} from "../order-card-details/OrderCard";
import {ReceiptText, LoaderCircle, CircleAlert } from "lucide-react";
import { api } from "@/app/lib/http";
import type { Order } from "../kitchen";

export function FinishedOrders(){
    const { data:orders, isPending, isError, error } = useQuery({
            queryFn : async () => {
                const res = await api.get<Order[]>("/kitchen/orders/finished");
                return res.data
            },
            queryKey : ["Finished Orders"],
        })
    
    if (isPending) {
        return (
            <TabsContent value="Finished Orders" className={"mt-30 sm:mt-35 md:mt-40 lg:mt-40 xl:mt-40 flex flex-col justify-center items-center"}>
                <LoaderCircle className="animate-spin text-[#a1a1a1] size-10 sm:size-10 md:size-15 lg:size-20 xl:size-25" />
                <h1 className="text-[#a1a1a1] font-bold text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl">Loading Orders...</h1>
                <p className=" text-[#a1a1a1] text-md sm:text-lg md:text-xl lg:text-2xl xl:text-3xl">Please wait while we fetch your orders</p>
            </TabsContent>
        )
    }
    
    if (isError) {
        return (
            <TabsContent value="Finished Orders" className={"mt-30 sm:mt-35 md:mt-40 lg:mt-40 xl:mt-40 flex flex-col justify-center items-center"}>
                <CircleAlert className="text-red-600 size-10 sm:size-10 md:size-15 lg:size-20 xl:size-25" />
                <h1 className="text-red-600 font-bold text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl">Failed to Load Orders!</h1>
                <p className=" text-red-600 text-md sm:text-lg md:text-xl lg:text-2xl xl:text-3xl">{error.message}</p>
            </TabsContent>
        )
    }
    
    return(
        <>
        {
            !orders.length ?
                    (
                        <TabsContent value="Finished Orders" className={"mt-30 sm:mt-35 md:mt-40 lg:mt-40 xl:mt-40 flex flex-col justify-center items-center"}>
                            <ReceiptText className="text-[#a1a1a1] size-10 sm:size-10 md:size-15 lg:size-20 xl:size-25"/>
                            <h1 className="text-[#a1a1a1] font-bold text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl">
                                Nothing to see here
                            </h1>
                            <p className=" text-[#a1a1a1] text-md sm:text-lg md:text-xl lg:text-2xl xl:text-3xl">
                                Go to the "New Orders" tab to accept new orders
                            </p>
                        </TabsContent>
                    ) : 
                    (
                        <TabsContent value="Finished Orders" className={"grid lg:grid-cols-3 md:grid-cols-2 gap-2"}>
                            {orders.map((order)=>(<OrderCard key={order.id} order={order}/>))}
                        </TabsContent>
                    )
            }
        </>
    );
}
