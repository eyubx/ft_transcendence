import { useQuery } from "@tanstack/react-query";

import { movementQuery } from "@/stock/queries/movement-queries";
import type { GetMovementsParams } from "@/stock/types/movement";

export function useMovements(params: GetMovementsParams) {
  return useQuery(movementQuery(params));
}
