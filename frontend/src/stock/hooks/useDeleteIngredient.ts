import { useMutation, useQueryClient } from "@tanstack/react-query";
import { deleteIngredient } from "@/stock/service/inventoryService";

export function useDeleteIngredient() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deleteIngredient,

    onSuccess: async () => {
      await queryClient.invalidateQueries({
        queryKey: ["inventory"],
      });
    },
  });
}