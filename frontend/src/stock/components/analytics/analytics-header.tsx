import { Download } from "lucide-react";

import { Header } from "../common/Header";

type AnalyticsHeaderProps = {
  onExport: () => void;
};

export function AnalyticsHeader({ onExport }: AnalyticsHeaderProps) {
  return (
    <Header
      eyebrow="Insights"
      title="Analytics"
      description="Understand inventory performance, trends and stock efficiency."
      actions={[
        {
          label: "Export Report",
          icon: <Download className="size-[15px] stroke-[1.8]" />,
          variant: "outline",
          onClick: onExport,
        },
      ]}
    />
  );
}
