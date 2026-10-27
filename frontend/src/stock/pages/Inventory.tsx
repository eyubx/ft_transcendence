import { InventoryHeader } from "../components/inventory/inventory-header";

export default function Inventory() {
  const handleExport = () => {
    console.log("Export inventory");
  };

  const handleAddProduct = () => {
    console.log("Open add product");
  };

  return (
    <main className="min-h-screen bg-[#F5F5F7] text-[#1D1D1F]">
      <div className="mx-auto w-full max-w-[1600px] px-8 py-8">
        <InventoryHeader
          onExport={handleExport}
          onAddProduct={handleAddProduct}
        />
      </div>
    </main>
  );
}
