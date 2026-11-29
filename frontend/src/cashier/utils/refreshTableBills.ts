import type { QueryClient } from "@tanstack/react-query";
import type { RestaurantTables } from "../interface/restaurantTable";

export async function refreshTableBills(queryClient: QueryClient) {
    await queryClient.invalidateQueries({
        queryKey: ["cashier", "tables"],
        exact: true,
        refetchType: "all",
    });

    const tables = queryClient.getQueryState<RestaurantTables>(["cashier", "tables"]);
    // A failed or superseded refresh must not use old occupancy data.
    if (tables?.status !== "success" || tables.fetchStatus !== "idle") return;

    await queryClient.invalidateQueries({
        queryKey: ["cashier", "table"],
        predicate: ({ queryKey }) => tables.data?.tables.some(
            (table) => table.id === queryKey[2] && table.status,
        ) ?? false,
    });
}
