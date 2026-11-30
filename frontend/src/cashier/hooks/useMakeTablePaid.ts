import { toast } from "@/app/components/ui/toast";
import { api } from "@/app/lib/http";
import { useMutation } from "@tanstack/react-query";

export function useMakeTablePaid() {

    return useMutation({
        mutationFn: (sessionId: number) => api.patch(`cashier/sessions/${sessionId}/pay`),
        onSuccess: () => {
            toast.add({ title: "Payment recorded", description: "The table session is closed.", type: "success" });
        },
    });
}