import { useMovements } from "@/stock/hooks/useMovements";

import { MovementHistory } from "@/stock/components/movements/movement-history";
import { MovementsHeader } from "@/stock/components/movements/movements-header";

export default function Movements() {
  const { data = [], isLoading, isError, isFetching, refetch } = useMovements();
  const handleRefetch = () => void refetch();

  return (
    <div className="space-y-6">
      <MovementsHeader
        isFetching={isFetching}
        onRefetch={handleRefetch}
      />
      <MovementHistory
        movements={data}
        isLoading={isLoading}
        isError={isError}
        onRetry={handleRefetch}
      />
    </div>
  );
}
