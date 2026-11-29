import { api } from "@/app/lib/http";
import { useMutation } from "@tanstack/react-query";

export function useMakeTablePaid(tableId: number) {
    // const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (sessionId: number) => api.patch(`cashier/sessions/${sessionId}/pay`),
        // onSuccess: () => {
        //     queryClient.invalidateQueries({ queryKey: ["cashier", "reports"] });
        //      queryClient.invalidateQueries({ queryKey: ["cashier", "orders"] });
        //     queryClient.invalidateQueries({ queryKey: ["cashier", "tables"] });
        //     queryClient.invalidateQueries({ queryKey: ["cashier", "table", tableId, "bill"], refetchType: "none" });
        // },
    });
}
