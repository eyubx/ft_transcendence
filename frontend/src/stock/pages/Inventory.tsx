
import { useInventoryStore } from "@/stock/stores/inventory";

import InventoryHeader from "@/stock/components/inventory/inventory-header";
import InventoryStats from "@/stock/components/inventory/inventory-stats";
import { AddIngredientDialog } from "@/stock/components/inventory/add-ingredient-dialog";
import { ArchiveIngredientDialog } from "@/stock/components/inventory/archive-ingredient-dialog";
import { EditIngredientDialog } from "@/stock/components/inventory/edit-ingredient-dialog";
import { InventoryTable } from "@/stock/components/inventory/inventory-table";
import { InventoryToolbar } from "@/stock/components/inventory/inventory-toolbar";
import { CategoriesDialog } from "@/stock/components/inventory/categories-dialog";
import { SuppliersDialog } from "@/stock/components/inventory/suppliers-dialog";

import { useDebouncedValue } from "@/stock/hooks/use-debounced-value";
import { useInventory } from "@/stock/hooks/use-inventory";

export default function Inventory() {
  const search = useInventoryStore((state) => state.search);
  const status = useInventoryStore((state) => state.status);
  const page = useInventoryStore((state) => state.page);
  const pageSize = useInventoryStore((state) => state.pageSize);

  const setPage = useInventoryStore((state) => state.setPage);
  const setPageSize = useInventoryStore((state) => state.setPageSize);

  const isAddIngredientOpen = useInventoryStore(
    (state) => state.isAddIngredientOpen,
  );
  const isCategoriesOpen = useInventoryStore(
    (state) => state.isCategoriesOpen,
  );
  const isSuppliersOpen = useInventoryStore(
    (state) => state.isSuppliersOpen,
  );
  const isEditIngredientOpen = useInventoryStore(
    (state) => state.isEditIngredientOpen,
  );
  const isArchiveIngredientOpen = useInventoryStore(
    (state) => state.isArchiveIngredientOpen,
  );

  const selectedIngredient = useInventoryStore(
    (state) => state.selectedIngredient,
  );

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
  const closeEditIngredient = useInventoryStore(
    (state) => state.closeEditIngredient,
  );
  const closeArchiveIngredient = useInventoryStore(
    (state) => state.closeArchiveIngredient,
  );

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

  const hasFilters = Boolean(trimmedSearch || status);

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
        hasFilters={hasFilters}
        page={data?.page.number ?? page}
        pageSize={pageSize}
        onPageChange={setPage}
        onPageSizeChange={setPageSize}
        onEdit={openEditIngredient}
        onArchive={openArchiveIngredient}
        onRetry={() => void refetch()}
      />

      <AddIngredientDialog
        open={isAddIngredientOpen}
        onOpenChange={setAddIngredientOpen}
      />

      <CategoriesDialog
        open={isCategoriesOpen}
        onOpenChange={setCategoriesOpen}
      />

      <SuppliersDialog
        open={isSuppliersOpen}
        onOpenChange={setSuppliersOpen}
      />

      {selectedIngredient && (
        <>
          <EditIngredientDialog
            open={isEditIngredientOpen}
            ingredient={selectedIngredient}
            onOpenChange={(open) => {
              if (!open) closeEditIngredient();
            }}
          />

          <ArchiveIngredientDialog
            open={isArchiveIngredientOpen}
            ingredient={selectedIngredient}
            onOpenChange={(open) => {
              if (!open) closeArchiveIngredient();
            }}
            onArchived={() => {
              if (data && data.content.length <= 1 && page > 0) {
                setPage(page - 1);
              }
            }}
          />
        </>
      )}
    </div>
  );
}
