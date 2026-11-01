import type {ReactNode} from "react"
import type {RestaurantTablesInfo} from "@/cashier/interface/RestaurantTable";
import type {LiveOrder} from "@/cashier/interface/liveOrders";

export type TablesProps = {
  children?: ReactNode;
  table: RestaurantTablesInfo;
  orders?: LiveOrder[];
};
