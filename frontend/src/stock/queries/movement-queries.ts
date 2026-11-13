import { queryOptions } from "@tanstack/react-query";

import { stockKeys } from "@/stock/queries/query-keys";

import {
  getMovementStats,
  getMovements,
} from "@/stock/service/movement.service";
import type { GetMovementsParams } from "@/stock/types/movement";

export const movementQuery = (params: GetMovementsParams) =>
  queryOptions({
    queryKey: stockKeys.movements.list(params),
    queryFn: () => getMovements(params),
  });

export const movementStatsQuery = () =>
  queryOptions({
    queryKey: stockKeys.movements.stats(),
    queryFn: getMovementStats,
  });
