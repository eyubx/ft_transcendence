import { PageHeader } from "@/stock/components/common/page-header";
import { DashboardStats } from "@/stock/components/dashboard/dashboard-stats";

export default function Dashboard() {
  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Workspace"
        title="Dashboard"
        description="Today's sales and live orders at a glance."
      />

      <DashboardStats />
    </div>
  );
}
