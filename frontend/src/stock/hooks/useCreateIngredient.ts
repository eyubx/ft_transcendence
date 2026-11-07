
// import { useMutation, useQueryClient } from "@tanstack/react-query";

// import { createIngredient } from "@/stock/service/inventoryService";

// export function useCreateIngredient() {
//   const queryClient = useQueryClient();

//   return useMutation({
//     mutationFn: createIngredient,

//     onSuccess: async () => {
//       await Promise.all([
//         queryClient.invalidateQueries({ queryKey: ["ingredients"] }),
//         queryClient.invalidateQueries({ queryKey: ["inventory-stats"] }),
//       ]);
//     },
//   });
// }
