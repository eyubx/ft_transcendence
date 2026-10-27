import { AnalyticsHeader } from "../components/analytics/analytics-header";

export default function Analytics() {
  const handleExport = () => {
    console.log("Export analytics report");
  };

  return (
    <main className="min-h-screen bg-[#F5F5F7] text-[#1D1D1F]">
      <div className="mx-auto w-full max-w-[1600px] px-8 py-8">
        <AnalyticsHeader onExport={handleExport} />
      </div>
    </main>
  );
}
