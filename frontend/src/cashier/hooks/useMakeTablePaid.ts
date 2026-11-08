import { api } from "@/app/lib/http";
import { useQueryClient, useMutation } from "@tanstack/react-query";

export function useMakeTablePaid(tableId: number) {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (sessionId: number) => api.patch(`cashier/sessions/${sessionId}/pay`),
        onSuccess: () => {
            void queryClient.invalidateQueries({ queryKey: ["cashier", "orders"] });
            void queryClient.invalidateQueries({ queryKey: ["cashier", "tables"] });
            void queryClient.invalidateQueries({ queryKey: ["cashier", "table", tableId, "bill"], refetchType: "none" });
        },
    });
}
