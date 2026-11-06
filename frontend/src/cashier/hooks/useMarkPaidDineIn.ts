import { publicApi } from "@/app/lib/http";
import { useQueryClient, useMutation } from "@tanstack/react-query";
import type {LiveOrders} from "@/cashier/interface/liveOrders";

export default function useMarkPaidDineIn() {
    
    const queryClient = useQueryClient();
    const mutation = useMutation({
        mutationFn: (orderId : number) => {
            return publicApi.patch(`api/cashier/table/order/${orderId}/pay`)
        },
        
        onSuccess: (_data , orderId : number) => {
                queryClient.setQueryData(['cashier', 'orders'] , (oldData : LiveOrders) => {
                   if (!oldData) return oldData;
                   
                   return {...oldData , countAll: oldData.countAll - 1, countReady: oldData.countReady - 1,liveOrder: oldData.liveOrders.map((order) => (
                    order.orderId === orderId ? {...order , status: "PAID"} : order
                   ))}
                }) 
                

        }
    });
    
    return mutation;
}