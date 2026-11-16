import type { PageMetadata } from "@/stock/types/inventory";

export type MovementType =
  | "PURCHASE"
  | "USAGE"
  | "WASTE"
  | "ADJUSTMENT";

// Mirrors IngredientMovementResponse: price/reason/orderId and the audit fields
// are nullable columns on the backend.
export interface StockMovement {
  id: number;
  ingredientId: number;
  ingredientName: string;
  movementType: MovementType;
  quantityChange: number;
  price: number | null;
  reason: string | null;
  orderId: number | null;
  createdById: number | null;
  createdByUsername: string | null;
  createdAt: string;
}

export interface MovementPageResponse {
  content: StockMovement[];
  page: PageMetadata;
}

export type GetMovementsParams = {
  page: number;
  size: number;
  search?: string;
  movementType?: MovementType;
};

export type MovementStats = {
  totalMovements: number;
  purchases: number;
  usage: number;
  waste: number;
  adjustments: number;
};
