
import BoxOrder from "@/cashier/orders/boxOrder";
import { Utensils, PaperBag } from "lucide-react";
import { useState } from "react";
import type { LiveOrder } from "../interface/liveOrders";
import { useOrders } from "../hooks/useOrders";

type Status = {
  status: "All" | "New" | "Preparing" | "Ready";
  title: string;
  path: string;
}

const statusOrder: Status[] = [
  {
  
    status: "New",
    title: "New Orders",

    path: "/images/icons-cashier/newOrders.svg"
  },

  {
    status: "Preparing",
    title: "Preparing",
    path: "/images/icons-cashier/preparing.svg"
  },
  {
    status: "Ready",
    title: "Ready & served",
    path: "/images/icons-cashier/check.svg"
  }

]

const fillterstatus: Status[] = [
  {
    status: "All",
    title: "All stages",
    path: "/images/icons-cashier/allOrders.svg"
  },
  {
    status: "New",
    title: "New Orders",
    path: "/images/icons-cashier/newOrders.svg"

  },

  {
    status: "Preparing",
    title: "Preparing",
    path: "/images/icons-cashier/preparing.svg"
  },
  {
    status: "Ready",
    title: "Ready & served",
    path: "/images/icons-cashier/check.svg"

  }
]

function matchesStatus(order: LiveOrder, status: Status["status"]) {
  switch (status) {
    case "All": return true;
    case "New": return order.status === "IDLE";
    case "Preparing": return order.status === "PREPARING";
    case "Ready": return order.status === "PREPARED" || order.status === "SERVED";
  }
}

function OrderCard({ order }: { order: LiveOrder }) {
  return <BoxOrder 
    {...order}
  />
}
function BoxOrdersStatus(props: Status & { orders: LiveOrder[] }) {
  return (
    <div className="flex flex-col gap-3 p-2 bg-[#F8F4EE] rounded-xl ">
      <div className="flex flex-row items-center justify-between gap-3 mr-2 ml-2">
        <div className="flex flex-row items-center gap-2 p-2">
          <img src={props.path} alt="" className="h-6 w-6 shrink-0" />
          <p className="font-geist font-semibold text-lg text-[#1E293B] ">
            {props.title}
          </p>
        </div>
        <span className={`flex bg-[#FCC8B9] h-6 min-w-6 shrink-0 items-center justify-center rounded-lg text-sm font-bold font-geist text-[#6E230D]`}>
          {props.orders.length}
        </span>
      </div>
      <hr className="border-b-emerald-200 border-b-2" />

      {props.orders.length === 0 ? <p className="p-4 text-[#64748B]">No orders in this stage.</p> :
        props.orders.map((order) => <OrderCard key={order.orderId} order={order} />)}
    </div>
  );
}

export default function Orders() {
  const [selectedStatus, setSelectedStatus] = useState<Status["status"]>("All");
  const query = useOrders();

  if (query.isLoading){
    return (<div className="flex flex-col items-center justify-center h-full">
      <img src="/images/images-Cashier/ramen-loading.gif" alt="Loading" className="max-md:h-auto max-md:max-w-full h-100 w-120" />
      <p className="font-geist font-semibold max-md:text-2xl max-md:wrap-anywhere text-4xl text-[#1E293B]">Loading...</p>
    </div>)
  
  }
  if (query.isError){
      return (<div className="flex flex-col items-center justify-center gap-6 h-full">
        <img src="/images/images-Cashier/ramen-error.gif" alt="Loading" className="max-md:h-auto max-md:max-w-full h-100 w-120" />
        <p className="font-geist font-semibold max-md:text-2xl max-md:wrap-anywhere text-4xl text-[#1E293B]">Error fetching orders: {query.error.message}</p>
      </div>)
  }
  const data = query.data;
  if (!data) {
    return <p className="p-4">No order data available.</p>;
  }
  
  const handleStatusCount = (status: Status["status"] | "DINE_IN" | "TAKEAWAY") => {
    if (status === "DINE_IN") return data.countDineIn;
    if (status === "TAKEAWAY") return data.countTakeaway;
    return data.liveOrders.filter((order) => matchesStatus(order, status)).length;
  };

  return (
    <div className="max-md:min-w-0 flex w-full min-h-full flex-col">
      <div className="max-md:flex-col max-md:items-stretch flex w-full flex-row justify-between items-center">
        <div className="max-md:ml-0 p-3 flex flex-col  ml-4 gap-1 ">
          <h2 className="font-geist font-bold max-md:text-2xl max-md:wrap-anywhere text-4xl text-[#1E293B]">
            Live Orders
          </h2>
          <p className="font-geist font-regular text-base text-[#64748B]">
            Real-time kitchen display system.
          </p>
        </div>

        <div className="flex flex-row gap-2 p-3">
          <div className="bg-[#B9D175] rounded-lg flex items-center justify-center p-3 gap-1 ">
            <Utensils className="w-4 h-4 text-white font-medium" />
            <p className="font-geist text-white text-sm font-medium">Dine-in ({handleStatusCount("DINE_IN")})</p>
          </div>
          <div className="bg-[#A55704] rounded-lg flex items-center justify-center p-3 gap-1">
            <PaperBag className="w-4 h-4 text-white font-medium" />
            <p className="font-geist text-white text-sm font-medium">Takeaway ({handleStatusCount("TAKEAWAY")})</p>
          </div>
        </div>
      </div>

      <div className="grid w-full grid-cols-1 gap-2 p-3 sm:grid-cols-2 lg:grid-cols-4 ">
        {fillterstatus.map((item) => (
          <button
            key={item.status}
            type="button"
            onClick={() => setSelectedStatus(item.status)}
            className={`cursor-pointer flex min-h-14 w-full items-center gap-3 rounded-xl border px-4 py-3 text-left font-geist transition-colors  ${selectedStatus === item.status
              ? "border-[#C43E18] bg-[#98431f] text-white "
              : item.status === "Ready"
                ? "border-[#C8DED3] bg-[#F8F4EE] text-[#3C715B] "
                : "border-[#E2E8EE] bg-[white] text-[#29465C] "
              }`}
          >
            <img
              src={item.path}
              alt=""
              className={`h-6 w-6 shrink-0 ${selectedStatus === item.status ? "brightness-0 invert" : ""}`}
            />
            <span className="min-w-0 flex-1 truncate text-sm font-semibold sm:text-base">
              {item.title}
            </span>
            <span className={`flex h-8 min-w-8 shrink-0 items-center justify-center rounded-lg px-2 text-sm font-bold ${selectedStatus === item.status
              ? "bg-white/15 text-white"
              : "bg-[#EEF2F5] text-[#607487]"
              }`}>
              {handleStatusCount(item.status)}
            </span>
          </button>

        ))}
      </div>
      {selectedStatus === "All" ? (
        <div className="grid grid-cols-1 gap-4 p-3 lg:grid-cols-3 max-md:mx-0 mr-4 ml-4">
          {statusOrder.map((item) => (
            <BoxOrdersStatus
              key={item.status}
              {...item}
              orders={data.liveOrders.filter((order) => matchesStatus(order, item.status))}
            />
          ))}
        </div>
      ) : 
      (
        <div className="p-3 max-md:mx-0 mr-4 ml-4">
          <div className="grid w-full items-start gap-4 rounded-xl bg-[#F8F4EE] p-3 max-md:grid-cols-1 md:grid-cols-2 lg:grid-cols-4 xl:grid-cols-5">
            {handleStatusCount(selectedStatus) === 0 ? <p className="p-4 text-[#64748B]">No orders in this stage.</p> :
              data.liveOrders
                .filter((order) => matchesStatus(order, selectedStatus))
                .map((order) => <OrderCard key={order.orderId} order={order} />)}
          </div>
        </div>
      )
      }
    </div>
  );
}
