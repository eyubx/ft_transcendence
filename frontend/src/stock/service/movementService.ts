import { api } from "@/app/lib/http";

import type { MovementListResponse } from "@/stock/types/movement";

// Get all stock movements
export async function getMovements(): Promise<MovementListResponse> {
  const response = await api.get<MovementListResponse>(
    "/api/stock/movements",
  );

  return response.data;
}
