import { Download, Plus } from "lucide-react";

import { Header } from "../common/Header";

type MovementsHeaderProps = {
  onExport: () => void;
  onAddMovement: () => void;
};

export function MovementsHeader({
  onExport,
  onAddMovement,
}: MovementsHeaderProps) {
  return (
    <Header
      eyebrow="Workspace"
      title="Stock Movements"
      description="Track stock entries, exits and inventory adjustments."
      actions={[
        {
          label: "Export",
          icon: <Download className="size-[15px] stroke-[1.8]" />,
          variant: "outline",
          onClick: onExport,
        },
        {
          label: "Add Movement",
          icon: <Plus className="size-[15px] stroke-[2]" />,
          onClick: onAddMovement,
        },
      ]}
    />
  );
}
