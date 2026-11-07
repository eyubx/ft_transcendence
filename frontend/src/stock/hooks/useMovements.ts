import { useQuery } from "@tanstack/react-query";

import {
  movementsQuery,
} from "@/stock/queries/movementQueries";

// Get all movements
export function useMovements() {
  return useQuery(movementsQuery());
}