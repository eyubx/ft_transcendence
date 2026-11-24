import {
  Plus,
  Tags,
  Truck,
} from "lucide-react";

import { PageHeader } from "../common/page-header";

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
    <PageHeader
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
          label: "Add Ingredient",
          icon: <Plus className="size-[15px] stroke-[2]" />,
          onClick: onAddProduct,
        },
      ]}
    />
  );
}