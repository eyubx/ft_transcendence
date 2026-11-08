import { useQuery } from "@tanstack/react-query";

import { movementStatsQuery } from "@/stock/queries/movementQueries";

export function useMovementStats() {
  return useQuery(movementStatsQuery());
}
