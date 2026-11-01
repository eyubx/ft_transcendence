import {
  Plus,
  Tags,
  Truck,
} from "lucide-react";

import { useInventoryStore } from "../../stores/inventory";
import { Header } from "../common/Header";

export function InventoryHeader() {
  const openAddProduct = useInventoryStore(
    (state) => state.openAddProduct,
  );

  const openCategories = useInventoryStore(
    (state) => state.openCategories,
  );

  const openSuppliers = useInventoryStore(
    (state) => state.openSuppliers,
  );

  return (
    <Header
      eyebrow="Workspace"
      title="Inventory"
      description="Manage products, quantities and stock levels."
      actions={[
        {
          label: "Categories",
          icon: <Tags className="size-[15px] stroke-[1.8]" />,
          onClick: openCategories,
          variant: "outline",
        },
        {
          label: "Suppliers",
          icon: <Truck className="size-[15px] stroke-[1.8]" />,
          onClick: openSuppliers,
          variant: "outline",
        },
        {
          label: "Add Product",
          icon: <Plus className="size-[15px] stroke-[2]" />,
          onClick: openAddProduct,
        },
      ]}
    />
  );
}