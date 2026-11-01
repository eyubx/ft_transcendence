import type { RestaurantTables } from "@/cashier/interface/RestaurantTable";
import { useRestaurentTables } from "../api/useRestaurentTables";
import { useOrders } from "../api/useOrders";
import type { LiveOrder } from "../interface/liveOrders";
import { handelColor } from "@/cashier/utils/handelColor";
import DrawerTableBoxOrder from "./drawerDataTable";
import type { TablesProps } from "@/cashier/type/TablesProps";

const handelStatusIcon = (status: boolean, needAttention: boolean): string => {
  if (needAttention == true)
    return "/images/icons-cashier/needAttantion.svg"
  else if (status == true)
    return "/images/icons-cashier/occupied.svg"
  else
    return "/images/icons-cashier/available.svg"
}

const countTotalPrice = (orders: LiveOrder[]): number => {

  let totalPrice = 0;
  orders.forEach((order) => {
    totalPrice += order.totalPrice;
  });
  return totalPrice;
};

export function TableBox(props: TablesProps) {
  const colorStyle = handelColor(props.table.status, props.table.needAttention);
  return (
    <div
      key={props.table.id}
      className={`flex min-h-36 flex-col justify-between rounded-2xl gap-3 p-5 ${colorStyle}`}
    >
      <div className="flex items-center justify-between">
        <h3 className="text-2xl font-bold">{props.table.name}</h3>
        <span className="text-xs font-semibold uppercase opacity-80 font-giest">
          {props.table.needAttention == true
            ? "Need Attention"
            : props.table.status == false
              ? "Available"
              : "Occupied"}
        </span>
      </div >
      <div className="flex items-center justify-center gap-2">
        <img
          src={handelStatusIcon(props.table.status, props.table.needAttention)}
          alt="Table Status"
          className={` ${props.table.status == false ? "w-30" : "w-23 h-23"} ${props.table.status || props.table.needAttention ? "invert" : ""}`}
        />
      </div>
      <div className="flex items-center justify-between text-sm">
        <span className="flex items-center justify-centergap-1 text-base font-semibold ">
          {/* <DollarSign size={16} /> */}
          <span className="text-base font-semibold mr-0.5">MAD</span>
          {countTotalPrice(props.orders ?? []).toFixed(2)}
        </span>
      </div>
    </div>
  );
}

export default function Tables() {

  const tablesQuery = useRestaurentTables();
  const ordersQuery = useOrders();

  if (tablesQuery.isLoading || ordersQuery.isLoading) {
    return (
      <div className="flex items-center justify-center h-full">
        <p className="font-geist text-lg text-[#1E293B]">Loading...</p>
      </div>
    )
  }
  if (tablesQuery.isError || ordersQuery.isError) {
    console.error("Error loading tables or orders:", tablesQuery.error, ordersQuery.error);
    return (
      <div className="flex items-center justify-center h-full">
        <p className="font-geist text-lg text-[#1E293B]">Error loading tables.</p>
      </div>
    )
  }

  if ((!tablesQuery.isSuccess && !tablesQuery.data) || (!ordersQuery.isSuccess && !ordersQuery.data)) {
    return (
      <div className="flex items-center justify-center h-full">
        <p className="font-geist text-lg text-[#1E293B]">No tables available.</p>
      </div>
    )
  }

  const ordersData = ordersQuery.data;
  const tablesData: RestaurantTables = tablesQuery.data;
  return (
    <div className="flex h-full flex-col  p-4 gap-4">
      <div className="w-full h-16 flex flex-row items-center justify-between ">
        <div className="flex flex-col shrink-0 items-start justify-start ">
          <h2 className="font-geist font-bold  text-3xl text-[#1e293b] ">
            Table Management
          </h2>
          <p className="font-geist font-regular text-base text-[#64748B]">
            Main Dining Room floor plan and statuses.
          </p>
        </div>
        <div className="flex h-full flex-row gap-4  justify-center items-center ">
          <div className=" flex h-11 w-36   justify-center items-center  bg-(--color-avilable) rounded-xl">
            <p className="font-geist font-semibold text-base text-white">
              Available ({tablesData.availableCount})
            </p>
          </div>
          <div className=" flex h-11 w-36 justify-center items-center  bg-(--color-occupied) rounded-xl">
            <p className="font-geist font-semibold text-base text-white">
              Occupied ({tablesData.occupiedCount})
            </p>
          </div>
          <div className=" flex h-11 w-44 justify-center items-center bg-(--color-needsAttention) rounded-xl">
            <p className="font-geist font-semibold text-base text-white">
              Needs Attention ({tablesData.needAttentionCount})
            </p>
          </div>
        </div>
      </div>
      <div className="grid grid-cols-2 content-start gap-4 lg:grid-cols-4 xl:grid-cols-5">
        {tablesData.tables.map((table) => (

          <DrawerTableBoxOrder
            key={table.id}
            table={table}
            orders={ordersData?.liveOrders.filter((o) => o.tableName === table.name)}
          />
        ))}
      </div>
    </div>
  );
}
