import PageHeader from "../../common/PageHeader";
import InventoryTable from "../../components/inventory/inventoryTable";

export default function InventoryPage() {
  return (
    <div className="flex h-full min-h-0 flex-col gap-5">
      <PageHeader
        eyebrow="Overview"
        title="Inventory"
        description="Get a clear overview of your inventory and stock activity."
      />

      <InventoryTable />
    </div>
  );
}
