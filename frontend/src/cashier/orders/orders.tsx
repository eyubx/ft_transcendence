
import BoxOrder from "@/cashier/orders/boxOrder";
import { CheckCheck, Utensils, PaperBag } from "lucide-react";
import { useState } from "react";
type Status = {
  status: "All" | "New" | "Preparing" | "Ready";
  title: string;
  path: string;
}


const status: Status[] = [
{
    status: "All",
    title : "All Orders",
    path: "/images/icons-cashier/allOrders.svg"
  },
  {
    status: "New",
    title : "New Orders",
    path: "/images/icons-cashier/newOrders.svg"

  },
  
  {
    status: "Preparing",
    title : "In Progress",
       path: "/images/icons-cashier/preparing.svg"
  },
  {
    status: "Ready",
    title : "Ready",
    path: "/images/icons-cashier/check.svg"
  }
]

// export function BoxOrdersStatus(props: Status) {
//   return (
//     <div className="flex h-[calc(100vh-200px)] w-full flex-col items-center justify-between gap-3 overflow-y-auto rounded-lg bg-[#ffffff69] p-2">
//       <div className="flex flex-row justify-between itemes-center gap-2 w-full p-4 bg-[#ffffff69] rounded-lg">
//         <div className="flex flex-row justify-between items-center gap-2 p-2">
//           <img
//             src={props.path}
//             alt={props.title}
//             className="w-4 h-4"
//           />
//           <p className="font-geist font-bold text-base text-[#1E1B15]">
//             {props.title}
//           </p>
//         </div>
//         <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border-2 mt-2 border-[#F54E1E] bg-(--color-primary) font-geist text-xs font-bold text-white">
//           3
//         </span>
//       </div>
      
//       <BoxOrder/>
//       <BoxOrder/>
//       <BoxOrder/>
//       <BoxOrder/>
//       <BoxOrder/>
//       <BoxOrder/>
//       <BoxOrder/>
//       <BoxOrder/>
//       <BoxOrder/>
//     </div>
//   );
// }

export default function Orders() {
    const [selectedStatus, setSelectedStatus] = useState("All stages");
    // const [allOrders , setOrders] = useState([]);
    

  
  const LiveOrder = {
  "countTakeaway": 2,
  "countDineIn": 2,
  "liveOrders": [
    {
      "orderId": 4088,
      "orderType": "DINE_IN",
      "status": "IDLE",
      "createAt": "2026-10-23T12:30:00",
      "tableName": "T-01",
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
          <div className="bg-[#F6C445] rounded-lg flex items-center justify-center p-3 gap-1 ">
              <Utensils className="w-4 h-4 text-white font-medium" /> 
              <p className="font-geist text-white text-sm font-medium">Dine-in (12)</p>
          </div>
          <div className="bg-[#F05A28] rounded-lg flex items-center justify-center p-3 gap-1">
            <PaperBag className="w-4 h-4 text-white font-medium"/>
            <p className="font-geist text-white text-sm font-medium">Takeaway (5)</p>
          </div>
        </div>
      </div>
      {/* <div className="flex flex-row gap-5 p-3 h-full mr-4 ml-4  overflow-y-hidden">
          {status.map((item) =>(
            <BoxOrdersStatus key={item.status} {...item} />
          ))}
      </div> */}
      <div className="flex flex-row ">
          {status.map((item) => (
            <button key={item.status}
            onClick={() => setSelectedStatus(item.status)}
            className={``}
            >
            <img src={item.path} alt={item.title}/>
            {item.title}
            </button>
            ))}
      </div>
    </div>
  );
}
