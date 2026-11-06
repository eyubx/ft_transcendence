import { publicApi } from "@/app/lib/http";
import { useQueryClient, useMutation } from "@tanstack/react-query";
import type {LiveOrders} from "@/cashier/interface/liveOrders";

export function useMarkServed() {
  const queryClient = useQueryClient();
  const mutation = useMutation({
    
    mutationFn: (orderId: number) => {
      return publicApi.patch(`api/cashier/orders/${orderId}/served`);
    },

    onSuccess: (_data, orderId : number) => {
      // queryClient.invalidateQueries({
      //   queryKey: ["cashier", "orders"],
      // });
      
      queryClient.setQueryData(["cashier", "orders"], (oldData: LiveOrders) => {
        if (!oldData) return oldData;
        
        return {
          ...oldData, liveOrders:oldData.liveOrders.map((order) => (
          order.orderId === orderId ? {...order , status : "SERVED"} : order
          
        ))};
      }
      )},
    
  });

  return mutation;
}

