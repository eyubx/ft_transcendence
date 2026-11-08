import { queryOptions } from "@tanstack/react-query";

import {
  getMovementStats,
  getMovements,
} from "@/stock/service/movementService";
import type { GetMovementsParams } from "@/stock/types/movement";

export const movementQuery = (params: GetMovementsParams) =>
  queryOptions({
    queryKey: ["stock", "movements", params],
    queryFn: () => getMovements(params),
  });

export const movementStatsQueryKey = ["stock", "movement-stats"] as const;

export const movementStatsQuery = () =>
  queryOptions({
    queryKey: movementStatsQueryKey,
    queryFn: getMovementStats,
  });
