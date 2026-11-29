import { api } from "@/app/lib/http";
import { useMutation } from "@tanstack/react-query";

export function useMakeTablePaid() {

    return useMutation({
        mutationFn: (sessionId: number) => api.patch(`cashier/sessions/${sessionId}/pay`),
    });
}
