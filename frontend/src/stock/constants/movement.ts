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
    background: "bg-emerald-500/10",
    border: "border-emerald-500/20",
  },

  USAGE: {
    label: "Usage",
    description: "Ingredients consumed",
    icon: Utensils,
    color: "text-blue-600",
    background: "bg-blue-500/10",
    border: "border-blue-500/20",
  },

  WASTE: {
    label: "Waste",
    description: "Damaged or discarded stock",
    icon: Trash2,
    color: "text-rose-600",
    background: "bg-rose-500/10",
    border: "border-rose-500/20",
  },

  ADJUSTMENT: {
    label: "Adjustment",
    description: "Manual stock correction",
    icon: ArrowLeftRight,
    color: "text-violet-600",
    background: "bg-violet-500/10",
    border: "border-violet-500/20",
  },
} as const;
