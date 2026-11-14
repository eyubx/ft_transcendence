import { useQuery } from "@tanstack/react-query";

import { movementStatsQuery } from "@/stock/queries/movement-queries";

export function useMovementStats() {
  return useQuery(movementStatsQuery());
}
