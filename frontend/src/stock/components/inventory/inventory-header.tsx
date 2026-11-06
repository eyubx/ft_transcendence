import {
  Plus,
  Tags,
  Truck,
} from "lucide-react";

import { Header } from "../common/Header";

type InventoryHeaderProps = {
  onAddProduct: () => void;
  onOpenCategories: () => void;
  onOpenSuppliers: () => void;
};

export default function InventoryHeader({
  onAddProduct,
  onOpenCategories,
  onOpenSuppliers,
}: InventoryHeaderProps) {
  return (
    <Header
      eyebrow="Workspace"
      title="Inventory"
      description="Manage products, quantities and stock levels."
      actions={[
        {
          label: "Categories",
          icon: <Tags className="size-[15px] stroke-[1.8]" />,
          onClick: onOpenCategories,
          variant: "outline",
        },
        {
          label: "Suppliers",
          icon: <Truck className="size-[15px] stroke-[1.8]" />,
          onClick: onOpenSuppliers,
          variant: "outline",
        },
        {
          label: "Add Product",
          icon: <Plus className="size-[15px] stroke-[2]" />,
          onClick: onAddProduct,
        },
      ]}
    />
  );
}