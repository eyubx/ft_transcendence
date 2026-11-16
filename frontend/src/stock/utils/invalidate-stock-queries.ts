import type { QueryClient, QueryKey } from "@tanstack/react-query";

import { stockKeys } from "@/stock/queries/query-keys";

export type StockQueryScope = {

  ingredients?: boolean;

  stats?: boolean;

  movements?: boolean;
  categories?: boolean;
  suppliers?: boolean;
};

export async function invalidateStockQueries(
  queryClient: QueryClient,
  scope: StockQueryScope = {},
): Promise<void> {
  const {
    ingredients = true,
    stats = true,
    movements = true,
    categories = false,
    suppliers = false,
  } = scope;

  const queryKeys: QueryKey[] = [];

  if (ingredients) queryKeys.push(stockKeys.inventory.ingredients());
  if (stats) queryKeys.push(stockKeys.inventory.stats());
  if (movements) queryKeys.push(stockKeys.movements.all());
  if (categories) queryKeys.push(stockKeys.inventory.categories());
  if (suppliers) queryKeys.push(stockKeys.inventory.suppliers());

  await Promise.all(
    queryKeys.map((queryKey) => queryClient.invalidateQueries({ queryKey })),
  );
}
