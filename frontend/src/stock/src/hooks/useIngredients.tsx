import { $api } from "@/app/lib/utils";

import { PAGE_SIZE, useInventoryStore } from "../stores/inventoryStore";
import { useDebouncedValue } from "./useDebounce";

export function useIngredients() {
  const { search, page, sorting } = useInventoryStore();
  const debouncedSearch = useDebouncedValue(search, 400);
  const [sort] = sorting;

  return $api.useQuery(
    "get",
    "/api/stock/ingredients",
    {
      params: {
        query: {
          page,
          size: PAGE_SIZE,
          search: debouncedSearch || undefined,
          sortBy: sort?.id ?? "name",
          direction: sort?.desc ? "desc" : "asc",
        },
      },
    },
    { keepPreviousData: true }, // v4. On v5: placeholderData: keepPreviousData
  );
}
