import { PageHeader } from "@/stock/components/common/page-header";
import { DashboardStats } from "@/stock/components/dashboard/dashboard-stats";
import { ExpiringSoon } from "@/stock/components/dashboard/expiring-soon";
import { StockHealthChart } from "@/stock/components/dashboard/stock-health-chart";

export default function Dashboard() {
  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Workspace"
        title="Dashboard"
        description="Today's sales and live orders at a glance."
      />

      <DashboardStats />

      <div className="grid gap-6 lg:grid-cols-3">
        <ExpiringSoon />
        <StockHealthChart />
      </div>
    </div>
  );
}
