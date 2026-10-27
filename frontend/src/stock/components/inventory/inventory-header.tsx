import { Download, Plus } from "lucide-react";

import { Header } from "../common/Header";

type InventoryHeaderProps = {
  onExport: () => void;
  onAddProduct: () => void;
};

export function InventoryHeader({
  onExport,
  onAddProduct,
}: InventoryHeaderProps) {
  return (
    <Header
      eyebrow="Workspace"
      title="Inventory"
      description="Manage products, quantities and stock levels."
      actions={[
        {
          label: "Export",
          icon: <Download className="size-[15px] stroke-[1.8]" />,
          variant: "outline",
          onClick: onExport,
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
