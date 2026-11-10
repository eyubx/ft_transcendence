import type { INGREDIENT_UNITS } from "../schemas/ingredient.schema";

export const UNIT_LABELS: Record<
  (typeof INGREDIENT_UNITS)[number],
  string
> = {
  kg: "Kilogram (kg)",
  g: "Gram (g)",
  L: "Litre (L)",
  ml: "Millilitre (ml)",
  pcs: "Piece (pcs)",
};