export type MovementType =
  | "PURCHASE"
  | "USAGE"
  | "WASTE"
  | "ADJUSTMENT";

export interface StockMovement {
  id: number;
  ingredientId: number;
  ingredientName: string;
  movementType: MovementType;
  quantityChange: number;
  price: number;
  reason: string | null;
  orderId: number | null;
  createdAt: string;
}

export type MovementListResponse = StockMovement[];