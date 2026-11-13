import {
  ShoppingCart,
  Utensils,
  Trash2,
  ArrowLeftRight,
} from "lucide-react";

export const movementConfig = {
  PURCHASE: {
    label: "Purchase",
    description: "Stock received",
    icon: ShoppingCart,
    color: "text-emerald-600",
    background: "bg-emerald-50",
    border: "border-emerald-200",
  },

  USAGE: {
    label: "Usage",
    description: "Ingredients consumed",
    icon: Utensils,
    color: "text-blue-600",
    background: "bg-blue-50",
    border: "border-blue-200",
  },

  WASTE: {
    label: "Waste",
    description: "Damaged or discarded stock",
    icon: Trash2,
    color: "text-red-600",
    background: "bg-red-50",
    border: "border-red-200",
  },

  ADJUSTMENT: {
    label: "Adjustment",
    description: "Manual stock correction",
    icon: ArrowLeftRight,
    color: "text-amber-600",
    background: "bg-amber-50",
    border: "border-amber-200",
  },
} as const;
