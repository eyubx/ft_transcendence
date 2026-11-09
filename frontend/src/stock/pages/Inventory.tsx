import InventoryHeader from "@/stock/components/inventory/inventory-header";
import InventoryStats from "@/stock/components/inventory/inventory-stats";
import { AddIngredientDialog } from "@/stock/components/inventory/add-ingredient-dialog";
import { InventoryTable } from "@/stock/components/inventory/inventory-table";
import { InventoryToolbar } from "@/stock/components/inventory/inventory-toolbar";

import { useDebouncedValue } from "@/stock/hooks/useDebouncedValue";
import { useInventory } from "@/stock/hooks/useInventory";
import { useInventoryStore } from "@/stock/stores/inventory";

export default function Inventory() {
  // Zustand filters
  const search = useInventoryStore((state) => state.search);
  const status = useInventoryStore((state) => state.status);
  const page = useInventoryStore((state) => state.page);
  const pageSize = useInventoryStore((state) => state.pageSize);

  // Zustand pagination actions
  const setPage = useInventoryStore((state) => state.setPage);
  const setPageSize = useInventoryStore((state) => state.setPageSize);

  // Zustand dialog states
  const isAddIngredientOpen = useInventoryStore(
    (state) => state.isAddIngredientOpen,
  );
  const selectedIngredient = useInventoryStore(
    (state) => state.selectedIngredient,
  );

  // Zustand dialog actions
  const setAddIngredientOpen = useInventoryStore(
    (state) => state.setAddIngredientOpen,
  );
  const setCategoriesOpen = useInventoryStore(
    (state) => state.setCategoriesOpen,
  );
  const setSuppliersOpen = useInventoryStore(
    (state) => state.setSuppliersOpen,
  );
  const openEditIngredient = useInventoryStore(
    (state) => state.openEditIngredient,
  );
  const openArchiveIngredient = useInventoryStore(
    (state) => state.openArchiveIngredient,
  );

  // Search
  const trimmedSearch = useDebouncedValue(search, 400).trim();

  const queryParams = {
    page,
    size: pageSize,
    ...(trimmedSearch && { search: trimmedSearch }),
    ...(status && { status }),
  };

  const {
    data,
    isLoading,
    isFetching,
    isError,
    refetch,
  } = useInventory(queryParams);

  return (
    <div className="space-y-6">
      <InventoryHeader
        onAddProduct={() => setAddIngredientOpen(true)}
        onOpenCategories={() => setCategoriesOpen(true)}
        onOpenSuppliers={() => setSuppliersOpen(true)}
      />

      <InventoryStats />

      <InventoryToolbar
        totalElements={data?.page.totalElements ?? 0}
        isFetching={isFetching}
      />

      <InventoryTable
        ingredients={data?.content ?? []}
        totalElements={data?.page.totalElements ?? 0}
        isLoading={isLoading}
        isError={isError && !data}
        hasFilters={Boolean(search.trim() || status)}
        page={data?.page.number ?? page}
        pageSize={pageSize}
        onPageChange={setPage}
        onPageSizeChange={setPageSize}
        onEdit={openEditIngredient}
        onArchive={openArchiveIngredient}
        onRetry={() => void refetch()}
      />

      {/* Add Ingredient */}
      <AddIngredientDialog
        open={isAddIngredientOpen}
        onOpenChange={setAddIngredientOpen}
      />

      {/* Selected ingredient is available for Edit and Archive dialogs */}
      {selectedIngredient && (
        <>
          {/* Edit and Archive dialogs will be connected here */}
        </>
      )}
    </div>
  );
}