
import BoxOrder from "@/cashier/orders/boxOrder";
import { Utensils, PaperBag } from "lucide-react";
import { useState } from "react";
type Status = {
  status: "All" | "New" | "Preparing" | "Ready";
  title: string;
  path: string;
  count: number;
}

const LiveOrder = {
  "countTakeaway": 2,
  "countDineIn": 12,
  "countAll": 4,
  "countNew": 1,
  "countPreparing": 2,
  "countReady": 1,
  "liveOrders": [
    {
      "orderId": 4088,
      "orderType": "DINE_IN",
      "status": "IDLE",
      "createAt": "2026-10-23T12:30:00",
      "tableName": "T-01",
      "totalPrice": 105.00,
      "items": [
        {
          "orderItemId": 101,
          "productId": 10,
          "title": "Chicken tagine",
          "price": 95.00,
          "orderNote": "Less spicy, please",
          "supplements": [
            {
              "supplementId": 1,
              "title": "Extra olives",
              "price": 10.00
            },
            {
              "supplementId": 2,
              "title": "Bread",
              "price": 0.00
            }
          ],
          "supplementationPrice": 10.00
        }
      ]
    },
    {
      "orderId": 4083,
      "orderType": "DINE_IN",
      "status": "PREPARING",
      "createAt": "2026-10-23T12:15:00",
      "tableName": "T-03",
      "totalPrice": 105.00,
      "items": [
        {
          "orderItemId": 102,
          "productId": 11,
          "title": "Grilled seabass",
          "price": 145.00,
          "orderNote": "Sauce on the side",
          "supplements": [],
          "supplementationPrice": 0.00
        }
      ]
    },
    {
      "orderId": 4085,
      "orderType": "TAKEAWAY",
      "status": "PREPARED",
      "createAt": "2026-10-23T12:20:00",
      "tableName": null,
      "totalPrice": 105.00,

      "items": [
        {
          "orderItemId": 103,
          "productId": 12,
          "title": "Chicken sandwich",
          "price": 65.00,
          "orderNote": null,
          "supplements": [],
          "supplementationPrice": 0.00
        }
      ]
    },
    {
      "orderId": 4079,
      "orderType": "TAKEAWAY",
      "totalPrice": 105.00,

      "status": "SERVED",
      "createAt": "2026-10-23T12:05:00",
      "tableName": null,
      "items": [
        {
          "orderItemId": 104,
          "productId": 13,
          "title": "Margherita pizza",
          "price": 75.00,
          "orderNote": null,
          "supplements": [],
          "supplementationPrice": 0.00
        }
      ]
    }
  ]
}
const statusOrder: Status[] = [
  {
    status: "New",
    title: "New Orders",

    path: "/images/icons-cashier/newOrders.svg",
    count: 3


  },

  {
    status: "Preparing",
    title: "Preparing",
    path: "/images/icons-cashier/preparing.svg",
    count: 3
  },
  {
    status: "Ready",
    title: "Ready & served",
    path: "/images/icons-cashier/check.svg",
    count: 7
  }

]

const fillterstatus: Status[] = [
  {
    status: "All",
    title: "All stages",
    path: "/images/icons-cashier/allOrders.svg",
    count: 13
  },
  {
    status: "New",
    title: "New Orders",
    path: "/images/icons-cashier/newOrders.svg",
    count: 3

  },

  {
    status: "Preparing",
    title: "Preparing",
    path: "/images/icons-cashier/preparing.svg",
    count: 3
  },
  {
    status: "Ready",
    title: "Ready & served",
    path: "/images/icons-cashier/check.svg",
    count: 7

  }
]

const handleStatusCount = (orderType: string) => {
  switch (orderType) {
    case "All":
      return LiveOrder.countAll;
    case "New":
      return LiveOrder.countNew;
    case "Preparing":
      return LiveOrder.countPreparing;
    case "Ready":
      return LiveOrder.countReady;
    case "DINE_IN":
      return LiveOrder.countDineIn;
    case "TAKEAWAY":
      return LiveOrder.countTakeaway;
    default:
      return 0;
  }
}


export function BoxOrdersStatus(props: Status) {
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
          {handleStatusCount(props.status)}
        </span>
      </div>
      <hr className="border-b-emerald-200 border-b-2" />

      <BoxOrder />
      <BoxOrder />
      <BoxOrder />
      <BoxOrder />
      <BoxOrder />
      <BoxOrder />

      <BoxOrder />
      <BoxOrder />
      <BoxOrder />
    </div>
  );
}

export function BoxOrdersStatusFiltering(props: Status) {

  return (
    <div className="grid xl:grid-cols-5 w-full bg-[#F8F4EE] gap-2 p-3 rounded-xl lg:grid-cols-4 md:grid-cols-2">

      <BoxOrder />
      <BoxOrder />
      <BoxOrder />      <BoxOrder />
      <BoxOrder />
      <BoxOrder />      <BoxOrder />
      <BoxOrder />
      <BoxOrder />      <BoxOrder />
      <BoxOrder />
      <BoxOrder />      <BoxOrder />
      <BoxOrder />
      <BoxOrder />      <BoxOrder />
      <BoxOrder />
      <BoxOrder />
    </div>
  )
}


export default function Orders() {
  const [selectedStatus, setSelectedStatus] = useState<Status["status"]>("All");
  // const [allOrders , setOrders] = useState([]);

  const handleStatusCount = (orderType: string) => {
    switch (orderType) {
      case "All":
        return LiveOrder.countAll;
      case "New":
        return LiveOrder.countNew;
      case "Preparing":
        return LiveOrder.countPreparing;
      case "Ready":
        return LiveOrder.countReady;
      case "DINE_IN":
        return LiveOrder.countDineIn;
      case "TAKEAWAY":
        return LiveOrder.countTakeaway;
      default:
        return 0;
    }
  }
  return (
    <div className="flex w-full min-h-full flex-col">
      <div className="flex w-full flex-row justify-between items-center">
        <div className="p-3 flex flex-col  ml-4 gap-1 ">
          <h2 className="font-geist font-bold text-3xl text-[#1E293B]">
            Live Orders
          </h2>
          <p className="font-geist font-regular text-sm text-[#64748B]">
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
            aria-pressed={selectedStatus === item.status}
            className={`flex min-h-14 w-full items-center gap-3 rounded-xl border px-4 py-3 text-left font-geist transition-colors  ${selectedStatus === item.status
              ? "border-[#C43E18] bg-[#98441fc9] text-white shadow-sm"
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
      {
        selectedStatus === "All" ?
          <div className="grid grid-cols-1 gap-4 p-3 lg:grid-cols-3 mr-4 ml-4">
            {
              // selectedStatus === "All" ?
              statusOrder
                .filter(
                  () =>
                    selectedStatus === "All"
                )
                .map((item) => (
                  <BoxOrdersStatus key={item.status} {...item} />
                ))
            }

          </div> :
          <div className=" p-3 mr-4 ml-4">
            {
              statusOrder.filter((item) => item.status === selectedStatus).map((item) => <BoxOrdersStatusFiltering key={item.status} {...item} />)
            }
          </div>
      }
    </div>
  );
}
