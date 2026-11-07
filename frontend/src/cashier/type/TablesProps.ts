import type {ReactNode} from "react"
// import type {LiveOrder} from "@/cashier/interface/liveOrders";
// import type { SessionBill } from "../interface/sessionBill";
import type {RestaurantTablesInfo} from "@/cashier/interface/RestaurantTable"
export type TablesProps = {
  children: ReactNode;
  // orders: LiveOrder[];
  table: RestaurantTablesInfo;
  // sessionBill: SessionBill;  
};
