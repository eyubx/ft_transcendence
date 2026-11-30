import { toast } from "@/app/components/ui/toast";
import { api } from "@/app/lib/http";
import { useQueryClient, useMutation } from "@tanstack/react-query";

export default function useMarkPaidTakeaway() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (orderId: number) => api.patch(`cashier/orders/${orderId}/pay`),
        onSuccess: (_, orderId) => {
            toast.add({ title: "Payment recorded", description: `Order #${orderId} is paid.`, type: "success" });
            queryClient.invalidateQueries({ queryKey: ["cashier", "reports"] });
        },
    });
}
