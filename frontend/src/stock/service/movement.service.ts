import { api } from "@/app/lib/http";

import type {
  GetMovementsParams,
  MovementPageResponse,
  MovementStats,
} from "@/stock/types/movement";

export async function getMovements(
  params: GetMovementsParams,
): Promise<MovementPageResponse> {
  const response = await api.get<MovementPageResponse>(
    "/api/stock/movements",
    { params },
  );

  return response.data;
}

export async function getMovementStats(): Promise<MovementStats> {
  const response = await api.get<MovementStats>(
    "/api/stock/movements/stats",
  );

  return response.data;
}
