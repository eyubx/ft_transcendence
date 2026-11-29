import type { QueryClient } from "@tanstack/react-query";
import type { RestaurantTables } from "../interface/restaurantTable";

export async function refreshTableBills(queryClient: QueryClient) {
    await queryClient.invalidateQueries({
        queryKey: ["cashier", "tables"],
        exact: true,
        refetchType: "all",
    });

    const tables = queryClient.getQueryState<RestaurantTables>(["cashier", "tables"]);
    if (tables?.status !== "success" || tables.fetchStatus !== "idle") return;

    await queryClient.invalidateQueries({
        queryKey: ["cashier", "table"],
        predicate: (query) => {

            const tableId = query.queryKey[2];

            for (const table of tables.data?.tables ?? []) {

                if (table.id === tableId && table.status) {
                    return true;
                }
            }

            return false;
        }
    });
}
