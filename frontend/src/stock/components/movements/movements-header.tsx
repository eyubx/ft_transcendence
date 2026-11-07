import { RefreshCw } from "lucide-react";

import { Header } from "../common/Header";

type MovementsHeaderProps = {
  isFetching: boolean;
  onRefetch: () => void;
};

export function MovementsHeader({
  isFetching,
  onRefetch,
}: MovementsHeaderProps) {
  return (
    <Header
      eyebrow="Workspace"
      title="Stock Movements"
      description="Track stock entries, exits and inventory adjustments."
      actions={[
        {
          label: "Refetch",
          icon: (
            <RefreshCw
              aria-hidden="true"
              className={`size-4 ${isFetching ? "animate-spin motion-reduce:animate-none" : ""}`}
            />
          ),
          variant: "outline",
          onClick: onRefetch,
          disabled: isFetching,
        },
      ]}
    />
  );
}
