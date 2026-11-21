import { api } from "@/app/lib/http";
import { useQueryClient, useMutation } from "@tanstack/react-query";

export default function useMarkPaidTakeaway() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (orderId: number) => api.patch(`cashier/orders/${orderId}/pay`),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["cashier", "reports"] });
            queryClient.invalidateQueries({ queryKey: ["cashier", "orders"] });
        },
    });
}
