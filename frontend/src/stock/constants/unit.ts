import type { IngredientUnit } from "@/stock/types/inventory";

export const UNIT_LABELS: Record<IngredientUnit, string> = {
  kg: "Kilogram (kg)",
  g: "Gram (g)",
  L: "Litre (L)",
  ml: "Millilitre (ml)",
  pcs: "Piece (pcs)",
};
