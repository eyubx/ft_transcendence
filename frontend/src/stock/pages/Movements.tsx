import { MovementsHeader } from "../components/movements/movements-header";

export default function Movements() {
  const handleExport = () => {
    console.log("Export movements");
  };

  const handleAddMovement = () => {
    console.log("Open add movement");
  };

  return (
    <main className="min-h-screen bg-[#F5F5F7] text-[#1D1D1F]">
      <div className="mx-auto w-full max-w-[1600px] px-8 py-8">
        <MovementsHeader
          onExport={handleExport}
          onAddMovement={handleAddMovement}
        />
      </div>
    </main>
  );
}
