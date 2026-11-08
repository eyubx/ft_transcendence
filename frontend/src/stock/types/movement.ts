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
  price: number | null;
  reason: string | null;
  orderId: number | null;
  createdAt: string;
}

export interface MovementPageResponse {
  content: StockMovement[];
  page: {
    size: number;
    number: number;
    totalElements: number;
    totalPages: number;
  };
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
