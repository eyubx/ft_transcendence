import type { Ingredient } from "@/stock/types/inventory";

type InventoryDialogPlaceholdersProps = {
  isAddProductOpen: boolean;
  isCategoriesOpen: boolean;
  isSuppliersOpen: boolean;
  isEditOpen: boolean;
  isArchiveOpen: boolean;
  selectedIngredient: Ingredient | null;
};

export function InventoryDialogPlaceholders({
  isAddProductOpen, isCategoriesOpen, isSuppliersOpen, isEditOpen, isArchiveOpen,
  selectedIngredient,
}: InventoryDialogPlaceholdersProps) {
  return (
    <>
      {isAddProductOpen && <div>{/* Add ingredient dialog */}</div>}
      {isCategoriesOpen && <div>{/* Categories dialog */}</div>}
      {isSuppliersOpen && <div>{/* Suppliers dialog */}</div>}
      {isEditOpen && selectedIngredient && <div>{/* Edit ingredient dialog */}</div>}
      {isArchiveOpen && selectedIngredient && <div>{/* Archive confirmation dialog */}</div>}
    </>
  );
}
