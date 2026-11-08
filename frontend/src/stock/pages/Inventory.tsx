import { useCallback, useState } from "react";

import InventoryHeader from "@/stock/components/inventory/inventory-header";
import { InventoryDialogPlaceholders } from "@/stock/components/inventory/inventory-dialog-placeholders";
import InventoryStats from "@/stock/components/inventory/inventory-stats";
import { InventoryTable } from "@/stock/components/inventory/inventory-table";
import { InventoryToolbar } from "@/stock/components/inventory/inventory-toolbar";
import { useDebouncedValue } from "@/stock/hooks/useDebouncedValue";
import { useInventory } from "@/stock/hooks/useInventory";
import { useInventoryStore } from "@/stock/stores/inventory";
import type { Ingredient } from "@/stock/types/inventory";

export default function Inventory() {
  const [isAddProductOpen, setIsAddProductOpen] = useState(false);
  const [isCategoriesOpen, setIsCategoriesOpen] = useState(false);
  const [isSuppliersOpen, setIsSuppliersOpen] = useState(false);
  const [selectedIngredient, setSelectedIngredient] =
    useState<Ingredient | null>(null);
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [isArchiveOpen, setIsArchiveOpen] = useState(false);

  const search = useInventoryStore((state) => state.search);
  const status = useInventoryStore((state) => state.status);
  const page = useInventoryStore((state) => state.page);
  const pageSize = useInventoryStore((state) => state.pageSize);
  const setPage = useInventoryStore((state) => state.setPage);
  const setPageSize = useInventoryStore((state) => state.setPageSize);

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

  const handleEdit = useCallback((ingredient: Ingredient) => {
    setSelectedIngredient(ingredient);
    setIsEditOpen(true);
  }, []);
  const handleArchive = useCallback((ingredient: Ingredient) => {
    setSelectedIngredient(ingredient);
    setIsArchiveOpen(true);
  }, []);

  return (
    <div className="space-y-6">
      <InventoryHeader
        onAddProduct={() => setIsAddProductOpen(true)}
        onOpenCategories={() => setIsCategoriesOpen(true)}
        onOpenSuppliers={() => setIsSuppliersOpen(true)}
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
        onEdit={handleEdit}
        onArchive={handleArchive}
        onRetry={() => void refetch()}
      />
      <InventoryDialogPlaceholders
        isAddProductOpen={isAddProductOpen}
        isCategoriesOpen={isCategoriesOpen}
        isSuppliersOpen={isSuppliersOpen}
        isEditOpen={isEditOpen}
        isArchiveOpen={isArchiveOpen}
        selectedIngredient={selectedIngredient}
      />
    </div>
  );
}
