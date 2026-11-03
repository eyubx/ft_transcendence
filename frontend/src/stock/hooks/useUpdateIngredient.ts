import { useMutation, useQueryClient } from "@tanstack/react-query";

import { updateIngredient } from "@/stock/service/inventoryService";

import type {
  UpdateIngredientRequest,
} from "@/stock/types/inventory";

type UpdateParams = {
  id: number;
  payload: UpdateIngredientRequest;
};

export function useUpdateIngredient() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, payload }: UpdateParams) =>
      updateIngredient(id, payload),

    onSuccess: async () => {
      await queryClient.invalidateQueries({
        queryKey: ["inventory"],
      });
    },
  });
}