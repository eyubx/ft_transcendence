export type HealthStatus = "HEALTHY" | "MONITOR" | "AT_RISK" | "CRITICAL";

export type HealthStats = {
  score: number;
  status: HealthStatus;
  totalIngredients: number;
  expired: number;
  expiringSoon: number;
};

export type DashboardStats = {
  healthStats: HealthStats;
  todaySales: number;
  todayOrders: number;
  activeOrders: number;
  preparingOrders: number;
};
