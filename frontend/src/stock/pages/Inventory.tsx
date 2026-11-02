import { InventoryHeader } from "../components/inventory/inventory-header";
import InventoryStats from "../components/inventory/inventory-stats";

export default function Inventory() {
  return (
    <main className="min-h-full bg-[#F8FAFC] text-[#0F172A]">
      <div className="mx-auto w-full max-w-[1600px] px-5 py-6 sm:px-6 md:px-8 md:py-8">
        <InventoryHeader />
        <InventoryStats />
      </div>
    </main>
  );
}