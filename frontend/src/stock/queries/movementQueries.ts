import { queryOptions } from "@tanstack/react-query";

import {
  getMovements,
} from "@/stock/service/movementService";

// All movements
export const movementsQuery = () =>
  queryOptions({
    queryKey: ["inventory", "movements"],
    queryFn: getMovements,
  });
