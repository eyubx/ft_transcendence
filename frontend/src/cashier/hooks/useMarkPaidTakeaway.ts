import { api } from "@/app/lib/http";
import { useQueryClient, useMutation } from "@tanstack/react-query";
import type {LiveOrders} from "@/cashier/interface/liveOrders";

export default function useMarkPaidTakeaway() {
    const queryClient = useQueryClient();
    const mutation = useMutation(
    {
        mutationFn: (orderId: number) => {
           return api.patch(`cashier/orders/${orderId}/pay`)
        },
        
        onSuccess: (_data , orderId : number) => {
                queryClient.setQueryData(['cashier', 'orders'] , (oldData : LiveOrders) => {
                   if (!oldData) return oldData;
                   
                //    return {...oldData , countAll: oldData.countAll - 1, countReady: oldData.countReady - 1, liveOrder: oldData.liveOrders.map((order) => (
                //     order.orderId === orderId ? {...order , status: "PAID"} : order
                //    ))}

                return {...oldData , countAll: oldData.countAll - 1, countReady: oldData.countReady - 1, liveOrders: oldData.liveOrders.filter((order) => order.orderId !== orderId)};
                }) 
                

        }
    });

    return mutation;
}