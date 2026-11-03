import { useState } from "react";

import InventoryHeader from "@/stock/components/inventory/inventory-header";
import InventoryStats from "@/stock/components/inventory/inventory-stats";
import { InventoryToolbar } from "../components/inventory/inventory-toolbar";

export default function Inventory() {
  const [isAddProductOpen, setIsAddProductOpen] = useState(false);
  const [isCategoriesOpen, setIsCategoriesOpen] = useState(false);
  const [isSuppliersOpen, setIsSuppliersOpen] = useState(false);

  return (
    <div className="space-y-6">
      <InventoryHeader
        onAddProduct={() => setIsAddProductOpen(true)}
        onOpenCategories={() => setIsCategoriesOpen(true)}
        onOpenSuppliers={() => setIsSuppliersOpen(true)}
      />

      <InventoryStats />
      <InventoryToolbar />
      
      {isAddProductOpen && (
        <div>
          
        </div>
      )}

      {isCategoriesOpen && (
        <div>
          
        </div>
      )}

      {isSuppliersOpen && (
        <div>
          
        </div>
      )}
    </div>
  );
}