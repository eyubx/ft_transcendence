import { Badge } from "@/app/components/ui/badge";

type StockStatusProps = {
  status: "IN_STOCK" | "LOW_STOCK" | "OUT_OF_STOCK" | "EXPIRED";
};

const StockStatus = ({ status }: StockStatusProps) => {
  if (status === "IN_STOCK") {
    return <Badge className="bg-green-100 text-green-700">In Stock</Badge>;
  }

  if (status === "LOW_STOCK") {
    return <Badge className="bg-yellow-100 text-yellow-700">Low Stock</Badge>;
  }

  if (status === "OUT_OF_STOCK") {
    return <Badge className="bg-red-100 text-red-700">Out of Stock</Badge>;
  }

  if (status === "EXPIRED") {
    return <Badge className="bg-gray-100 text-gray-700">Expired</Badge>;
  }
};

export default StockStatus;
