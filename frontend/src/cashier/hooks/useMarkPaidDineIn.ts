import { api } from "@/app/lib/http";
import { useQueryClient, useMutation } from "@tanstack/react-query";

export default function useMarkPaidDineIn() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (orderId: number) => api.patch(`cashier/table/order/${orderId}/pay`),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["cashier", "reports"] });
            queryClient.invalidateQueries({ queryKey: ["cashier", "orders"] });
            queryClient.invalidateQueries({ queryKey: ["cashier", "tables"] });
            queryClient.invalidateQueries({ queryKey: ["cashier", "table"] });
        },
    });
}
