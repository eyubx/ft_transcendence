import { useQuery } from "@tanstack/react-query";

import { dashboardStatsQuery } from "@/stock/queries/dashboard-queries";

export function useDashboardStats() {
  return useQuery(dashboardStatsQuery());
}
