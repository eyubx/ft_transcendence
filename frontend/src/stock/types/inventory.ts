export type StockStatus = "IN_STOCK" | "LOW_STOCK" | "OUT_OF_STOCK" | "EXPIRED";

export type IngredientUnit = "kg" | "g" | "L" | "ml" | "pcs";

export type Ingredient = {
  id: number;
  name: string;
  category: string;
  supplier: string;
  quantity: number | null;
  price: number | null;
  minimumStock: number | null;
  unit: IngredientUnit | null;
  expirationDate: string | null;
  stockStatus: StockStatus;
};

export type PageMetadata = {
  size: number;
  number: number;
  totalElements: number;
  totalPages: number;
};

export type IngredientPageResponse = {
  content: Ingredient[];
  page: PageMetadata;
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

export type ExpiringIngredient = {
  id: number;
  name: string;
  expirationDate: string;
  daysLeft: number;
};

export type ExpiringIngredientsResponse = {
  items: ExpiringIngredient[];
  total: number;
};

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

export type UpdateIngredientPayload = CreateIngredientPayload;
