import { DashboardHeader } from "../components/dashboard/dashboard-header";

export default function Dashboard() {
  const handleExport = () => {
    console.log("Export dashboard");
  };

  const handleRefresh = () => {
    console.log("Refresh dashboard");
  };

  return (
    <main className="min-h-screen bg-[#F5F5F7] text-[#1D1D1F]">
      <div className="mx-auto w-full max-w-[1600px] px-8 py-8">
        <DashboardHeader onExport={handleExport} onRefresh={handleRefresh} />
      </div>
    </main>
  );
}
