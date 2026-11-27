import { api } from "@/app/lib/http";

import type { DashboardStats } from "@/stock/types/dashboard";

const BASE_URL = "/dashboard";

export const getDashboardStats = async (): Promise<DashboardStats> => {
  const { data } = await api.get<DashboardStats>(`${BASE_URL}/stats`);

  return data;
};
