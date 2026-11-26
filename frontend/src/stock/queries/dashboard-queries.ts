import { queryOptions } from "@tanstack/react-query";

import { stockKeys } from "@/stock/queries/query-keys";
import { getDashboardStats } from "@/stock/service/dashboard.service";

export const dashboardStatsQuery = () =>
  queryOptions({
    queryKey: stockKeys.dashboard.stats(),
    queryFn: getDashboardStats,
  });
