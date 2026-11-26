import { HeartPulse } from "lucide-react";

import { Card, CardContent } from "@/app/components/ui/card";
import { Skeleton } from "@/app/components/ui/skeleton";
import type {
  HealthStats,
  HealthStatus,
} from "@/stock/types/dashboard";

const STATUS_LABELS: Record<HealthStatus, string> = {
  HEALTHY: "Healthy",
  MONITOR: "Monitor",
  AT_RISK: "At risk",
  CRITICAL: "Critical",
};

const EMPTY_HEALTH: HealthStats = {
  score: 0,
  status: "HEALTHY",
  totalIngredients: 0,
  expired: 0,
  expiringSoon: 0,
};

type DashboardHealthCardProps = {
  health?: HealthStats;
  isLoading: boolean;
  isUnavailable?: boolean;
};

export function DashboardHealthCard({
  health,
  isLoading,
  isUnavailable = false,
}: DashboardHealthCardProps) {
  const stats = health ?? EMPTY_HEALTH;
  const score = Math.min(100, Math.max(0, Math.round(stats.score)));
  const status = isUnavailable ? "Stats unavailable" : STATUS_LABELS[stats.status];

  return (
    <Card className="h-[164px] rounded-md border border-[#E5E7EB] bg-[#F54E1E] !ring-0">
      <CardContent className="relative flex h-full flex-col justify-between px-4 py-4">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <p className="text-[11px] font-medium leading-4 text-white/75">
              Ingredient health
            </p>

            {isLoading ? (
              <Skeleton className="mt-1.5 h-9 w-20 rounded-md bg-white/20" />
            ) : (
              <p className="mt-0.5 text-[32px] font-semibold leading-9 tracking-[-0.055em] text-white">
                {isUnavailable ? "—" : `${score}%`}
              </p>
            )}
          </div>

          <div className="flex size-9 shrink-0 items-center justify-center rounded-md bg-white/15 text-white">
            <HeartPulse aria-hidden="true" className="size-[17px] stroke-[1.8]" />
          </div>
        </div>

        {isLoading ? (
          <div className="space-y-2">
            <Skeleton className="h-1.5 w-full rounded-full bg-white/20" />
            <Skeleton className="h-5 w-48 rounded-md bg-white/15" />
          </div>
        ) : (
          <div className="space-y-2">
            <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/20">
              <div
                className="h-full rounded-full bg-white transition-[width] duration-500"
                style={{ width: `${isUnavailable ? 0 : score}%` }}
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="inline-flex rounded-md bg-white/15 px-2 py-1 text-[9px] font-medium leading-3 text-white">
                {status}
              </span>

              <span className="text-[10px] font-medium leading-3 text-white/75">
                {isUnavailable
                  ? "Stats unavailable"
                  : `${stats.expiringSoon} Expiring soon / ${stats.expired} Expired`}
              </span>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
