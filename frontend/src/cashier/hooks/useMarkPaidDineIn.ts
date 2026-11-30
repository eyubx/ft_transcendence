import { toast } from "@/app/components/ui/toast";
import { api } from "@/app/lib/http";
import { useQueryClient, useMutation } from "@tanstack/react-query";
import { refreshTableBills } from "../utils/refreshTableBills";

export default function useMarkPaidDineIn() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (orderId: number) => api.patch(`cashier/table/order/${orderId}/pay`),
        onSuccess: (_, orderId) => {
            toast.add({ title: "Payment recorded", description: `Order #${orderId} is paid.`, type: "success" });
            queryClient.invalidateQueries({ queryKey: ["cashier", "reports"] });
            queryClient.invalidateQueries({ queryKey: ["cashier", "orders"] });
            return refreshTableBills(queryClient);
        },
    });
}
