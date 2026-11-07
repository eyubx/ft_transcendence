import { api } from "@/app/lib/http";
import { useQueryClient, useMutation } from "@tanstack/react-query";


export function useMakeTablePaid() {
    const queryClient = useQueryClient();
    const mututation = useMutation({
        mutationFn: (sessionId : number) => {
            return api.patch(`cashier/sessions/${sessionId}/pay`);
        },
        
        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: ["cashier", "tables"],
            });
        }
    });
    return mututation;
}