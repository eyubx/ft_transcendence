import { Button } from "@/app/components/ui/button";
import { Field } from "@/app/components/ui/field";
import { Input } from "@/app/components/ui/input";
import BoxOrder from "@/cashier/orders/boxOrder";


type Status = {
  status: "New" | "Preparing" | "Ready";
  title: string;
  path: string;
}

const status: Status[] = [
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
    path: "/images/icons-cashier/ready.svg"
  }
]
export function InputInline() {
  return (
    <Field orientation="horizontal">
      <Input
        className="bg-white w-md h-10"
        type="search"
        placeholder="Search..."
      />
      <Button className="bg-black active:bg-orange-600 text-white  h-9 ">
        Search
      </Button>
    </Field>
  );
}

export function BoxOrdersStatus(props: Status) {
  return (
    <div className="flex h-[calc(100vh-200px)] w-full flex-col items-center justify-between gap-3 overflow-y-auto rounded-lg bg-[#ffffff69] p-2">
      <div className="flex flex-row justify-between itemes-center gap-2 w-full p-4 bg-[#ffffff69] rounded-lg">
        <div className="flex flex-row justify-between items-center gap-2 p-2">
          <img
            src={props.path}
            alt={props.title}
            className="w-4 h-4"
          />
          <p className="font-geist font-bold text-base text-[#1E1B15]">
            {props.title}
          </p>
        </div>
        <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border-2 mt-2 border-[#F54E1E] bg-(--color-primary) font-geist text-xs font-bold text-white">
          3
        </span>
      </div>
      
      <BoxOrder/>
      <BoxOrder/>
      <BoxOrder/>
      <BoxOrder/>
      <BoxOrder/>
      <BoxOrder/>
      <BoxOrder/>
      <BoxOrder/>
      <BoxOrder/>
    </div>
  );
}

export default function Orders() {
  return (
    <div className="flex w-full min-h-full flex-col  ">
      <div className="flex w-full flex-row justify-between items-center">
        <div className="p-3 flex flex-col  ml-4 gap-1 ">
          <h2 className="font-geist font-bold text-3xl text-[#1E293B]">
            Live Orders
          </h2>
          <p className="font-geist font-regular text-sm text-[#64748B]">
            Real-time kitchen display system.
          </p>
        </div>

        <div>
          <InputInline />
        </div>

        <div className="flex flex-row gap-2 p-3">
          <div className="bg-[#F6C445] rounded-full flex items-center justify-center p-3">
            <span className="bg-[#ffffff] rounded-full w-2 h-2 mr-1"></span>
            <p className="font-geist text-white text-sm ">Dine-in (12)</p>
          </div>
          <div className="bg-[#F05A28] rounded-full flex items-center justify-center p-3">
            <span className="bg-[#ffffff] rounded-full w-2 h-2 mr-1"></span>
            <p className="font-geist text-white text-sm">Takeaway (5)</p>
          </div>
        </div>
      </div>
      <div className="flex flex-row gap-5 p-3 h-full mr-4 ml-4  overflow-y-hidden">
          {status.map((item) =>(
            <BoxOrdersStatus key={item.status} {...item} />
          ))}
      </div>
    </div>
  );
}
