import { Clock3, DollarSign } from "lucide-react";
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/app/components/ui/drawer"


type TablesProps = {
  id: string;
  numberOrder: number;
  status: "Available" | "Waiter Requested" | "Occupied";
  time: string;
  price: number;
};


const tables: TablesProps[] = Array.from({ length: 15 }, (_, index) => ({
  id: (index + 1).toString(),
  numberOrder: index % 2 === 0 ? (index % 11) + 1 : 4000 + index,
  status:
    index % 3 === 0
      ? "Available"
      : index % 2 === 0
        ? "Waiter Requested"
        : "Occupied",
  time: `${(index % 5) + 1}m ago`,
  price: (index % 10) * 5 + 10,
}));

export function TableBox(table: TablesProps) {
  const isNeedAttention = table.status == "Waiter Requested";
  const isOccupied = table.status == "Occupied";
  const colorStyle = isNeedAttention
    ? "bg-[var(--color-needsAttention)] text-white border border-orange-200"
    : isOccupied
      ? "bg-[var(--color-occupied)] text-white border border-orange-600"
      : "bg-white text-[#334155] border border-black ";

  return (
    <div
      key={table.id}
      className={`flex min-h-36 flex-col justify-between rounded-2xl p-5 ${colorStyle}`}
    >
      <div className="flex items-center justify-between">
        <h3 className="text-2xl font-bold">T-{table.id.padStart(2, "0")}</h3>
        <span className="text-xs font-semibold uppercase opacity-80">
          {table.status == "Waiter Requested"
            ? "Attention"
            : table.status == "Occupied"
              ? "Occupied"
              : "Available"}
        </span>
      </div>
      <div className="flex items-center justify-between text-sm">
        <span className="flex items-center gap-1.5">
          {/* <UserRound size={16} /> */}
          Order #{table.numberOrder}
        </span>
        <span className="flex items-center gap-1.5">
          <Clock3 size={16} />
          {table.time}
        </span>
      </div>
      <span className="flex items-center gap-1 text-sm font-semibold">
        <DollarSign size={16} />
        {table.price.toFixed(2)}
      </span>
    </div>
  );
}


export default function Tables() {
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
              Available (12)
            </p>
          </div>
          <div className=" flex h-11 w-36 justify-center items-center  bg-(--color-occupied) rounded-xl">
            <p className="font-geist font-semibold text-base text-white">
              Occupied (8)
            </p>
          </div>
          <div className=" flex h-11 w-44 justify-center items-center bg-(--color-needsAttention) rounded-xl">
            <p className="font-geist font-semibold text-base text-white">
              Needs Attention (2)
            </p>
          </div>
        </div>
      </div>
      <div className="grid grid-cols-2 content-start gap-4 lg:grid-cols-4 xl:grid-cols-5">
        {tables.map((table) => (
          <Drawer dire>
            <DrawerTrigger><TableBox {...table}/></DrawerTrigger>
            <DrawerContent>
              <DrawerHeader>
                <DrawerTitle>

                </DrawerTitle>
                <DrawerDescription>

                </DrawerDescription>
              </DrawerHeader>
            {/* content here */}

              <DrawerFooter>
                {/* here buttons  */}
              </DrawerFooter>

            </DrawerContent>
          </Drawer >
     
        ))}
      </div>



      
    </div>
  );
}
