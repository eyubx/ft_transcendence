import { useState } from "react";

import { useDebouncedValue } from "@/stock/hooks/useDebouncedValue";
import { useInventory } from "@/stock/hooks/useInventory";
import { useInventoryStore } from "@/stock/stores/inventory";

import type { Ingredient } from "@/stock/types/inventory";

import InventoryHeader from "@/stock/components/inventory/inventory-header";
import InventoryStats from "@/stock/components/inventory/inventory-stats";
import { InventoryToolbar } from "@/stock/components/inventory/inventory-toolbar";
import { InventoryTable } from "@/stock/components/inventory/inventory-table";

export default function Inventory() {
  const [isAddProductOpen, setIsAddProductOpen] = useState(false);
  const [isCategoriesOpen, setIsCategoriesOpen] = useState(false);
  const [isSuppliersOpen, setIsSuppliersOpen] = useState(false);

  const [selectedIngredient, setSelectedIngredient] =
    useState<Ingredient | null>(null);

  const [isEditOpen, setIsEditOpen] = useState(false);
  const [isArchiveOpen, setIsArchiveOpen] = useState(false);

  // Zustand state
  const search = useInventoryStore((state) => state.search);
  const status = useInventoryStore((state) => state.status);
  const page = useInventoryStore((state) => state.page);
  const pageSize = useInventoryStore((state) => state.pageSize);

  const setPage = useInventoryStore((state) => state.setPage);
  const setPageSize = useInventoryStore((state) => state.setPageSize);

  // Debounced search
  const debouncedSearch = useDebouncedValue(search, 400);
  const trimmedSearch = debouncedSearch.trim();

  // API parameters — no sorting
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
  } = useInventory(queryParams);

  // Table actions
  const handleEdit = (ingredient: Ingredient) => {
    setSelectedIngredient(ingredient);
    setIsEditOpen(true);
  };

  const handleArchive = (ingredient: Ingredient) => {
    setSelectedIngredient(ingredient);
    setIsArchiveOpen(true);
  };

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
        page={page}
        pageSize={pageSize}
        onPageChange={setPage}
        onPageSizeChange={setPageSize}
        onEdit={handleEdit}
        onArchive={handleArchive}
      />

      {/* Add ingredient */}
      {isAddProductOpen && (
        <div>
          {/* Add ingredient dialog */}
        </div>
      )}

      {/* Categories */}
      {isCategoriesOpen && (
        <div>
          {/* Categories dialog */}
        </div>
      )}

      {/* Suppliers */}
      {isSuppliersOpen && (
        <div>
          {/* Suppliers dialog */}
        </div>
      )}

      {/* Edit ingredient */}
      {isEditOpen && selectedIngredient && (
        <div>
          {/* Edit ingredient dialog */}
        </div>
      )}

      {/* Archive ingredient */}
      {isArchiveOpen && selectedIngredient && (
        <div>
          {/* Archive confirmation dialog */}
        </div>
      )}
    </div>
  );
}