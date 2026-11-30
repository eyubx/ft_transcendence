import { toast } from "@/app/components/ui/toast";
import { api } from "@/app/lib/http";
import { useQueryClient, useMutation } from "@tanstack/react-query";
import type { RestaurantTables } from "../interface/restaurantTable";

export default function useTablesAttention() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (tableId: number) => api.patch(`cashier/tables/${tableId}/attention`),
    onSuccess: (_data, tableId) => {
      toast.add({ title: "Waiter request acknowledged", type: "success" });
      queryClient.setQueryData<RestaurantTables>(["cashier", "tables"], (previous) => {
        if (!previous?.tables.some((table) => table.id === tableId && table.needAttention)) {
          return previous;
        }

        return {
          ...previous,
          needAttentionCount: previous.needAttentionCount - 1,
          tables: previous.tables.map((table) =>
            table.id === tableId ? { ...table, needAttention: false } : table
          ),
        };
      });
      void queryClient.invalidateQueries({ queryKey: ["cashier", "table", tableId, "bill"] });
    },
  });
}
