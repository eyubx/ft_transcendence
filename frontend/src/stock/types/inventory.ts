
export type StockStatus =
  | "IN_STOCK"
  | "LOW_STOCK"
  | "OUT_OF_STOCK"
  | "EXPIRED";

export type Ingredient = {
  id: number;
  name: string;
  category: string;
  supplier: string;
  quantity: number | null;
  price: number;
  minimumStock: number | null;
  unit: string;
  expirationDate: string | null;
  stockStatus: StockStatus;
};

export type IngredientPageResponse = {
  content: Ingredient[];
  page: {
    size: number;
    number: number;
    totalElements: number;
    totalPages: number;
  };
};

export type GetIngredientsParams = {
  page: number;
  size: number;
  search?: string;
  status?: StockStatus;
};

export type InventoryStats = {
  totalIngredients: number;
  lowStock: number;
  outOfStock: number;
  expired: number;
};

export type CategoryOption = {
  id: number;
  title: string;
};

export type SupplierOption = {
  id: number;
  name: string;
};

export type IngredientUnit = "kg" | "g" | "L" | "ml" | "pcs";

export type CreateIngredientPayload = {
  name: string;
  categoryId: number;
  supplierId: number;
  quantity: number;
  minimumStock: number;
  price: number;
  unit: IngredientUnit;
  expirationDate: string;
};
