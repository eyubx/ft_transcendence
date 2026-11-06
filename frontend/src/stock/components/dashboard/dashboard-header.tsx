import { Download, RefreshCw } from "lucide-react";

import { Header } from "../common/Header";

type DashboardHeaderProps = {
  onExport: () => void;
  onRefresh: () => void;
};

export function DashboardHeader({ onExport, onRefresh }: DashboardHeaderProps) {
  return (
    <Header
      eyebrow="Overview"
      title="Dashboard"
      description="Monitor your inventory performance and stock health."
      actions={[
        {
          label: "Refresh",
          icon: <RefreshCw className="size-[15px] stroke-[1.8]" />,
          variant: "outline",
          onClick: onRefresh,
        },
        {
          label: "Export",
          icon: <Download className="size-[15px] stroke-[1.8]" />,
          variant: "outline",
          onClick: onExport,
        },
      ]}
    />
  );
}
