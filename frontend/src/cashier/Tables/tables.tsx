import { Clock3, DollarSign } from "lucide-react";
import {
  Drawer,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/app/components/ui/drawer";
import { CircleAlert } from "lucide-react";
import DrawerDataTable from "@/cashier/Tables/drawerDataTable";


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

const handelColor = (status: string): string => {
  const isNeedAttention = status == "Waiter Requested";
  const isOccupied = status == "Occupied";
  const colorStyle = isNeedAttention
    ? "bg-[var(--color-needsAttention)] text-white border border-orange-200"
    : isOccupied
      ? "bg-[var(--color-occupied)] text-white border border-orange-600"
      : "bg-white text-[#334155] border border-black ";

  return colorStyle;
};

export function TableBox(table: TablesProps) {
  // const isNeedAttention = table.status == "Waiter Requested";
  // const isOccupied = table.status == "Occupied";
  const colorStyle = handelColor(table.status);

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
          
          <Drawer swipeDirection="right" key={table.id}>
            <DrawerTrigger>
              <TableBox {...table} />
            </DrawerTrigger>
            <DrawerContent className="flex h-full flex-col items-stretch justify-start gap-4 bg-white xl:w-[26%]">
              <DrawerHeader className="bg-[#16232F] flex flex-col items-center justify-center gap-1.5 m-0 p-0 ">
                <DrawerTitle className="flex flex-col items-center justify-start gap-1.5 p-4">
                  <div className="flex flex-row gap-4 items-center justify-start ">
                    <h3 className="text-white font-geist font-extrabold text-3xl">
                      T-{table.id.padStart(2, "0")}
                    </h3>
                    <span
                      className={`${handelColor(table.status)} font-geist font-bold text-xs rounded-full p-1 pr-2 pl-2 border-0`}
                    >
                      {table.status.toUpperCase()}
                    </span>
                  </div>
                </DrawerTitle>
                <DrawerDescription className="bg-[#F4EDE3] w-full ">
                  <div className="flex flex-row items-center justify-between ">
                    <div className="flex flex-row items-center justify-start gap-2 pl-4">
                      <span className=" bg-red-500 rounded-full  flex items-center justify-center w-6 h-6 ">
                        <CircleAlert className="text-white w-4 h-4 " />
                      </span>
                      <p className="text-red-600 font-geist font-bold text-sm">
                        Check requested
                      </p>
                    </div>

                    <span className="text-white font-geist font-bold text-sm bg-red-500 text-center m-3 mr-2 p-2.5 rounded-full">
                      Resolved
                    </span>
                  </div>
                </DrawerDescription>
              </DrawerHeader>
              <DrawerDataTable />
              <DrawerFooter className="gap-4 p-4 pt-0">
                <hr className="border-[#16232f21]" />
                <div className="flex flex-col gap-3 font-space-mono text-[#5A6A76]">
                  <div className="flex items-center justify-between">
                    <span>Subtotal</span>
                    <span>$45.00</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>Tax (10%)</span>
                    <span>$4.50</span>
                  </div>
                  <hr className="border-[#16232f21]" />
                  <div className="flex items-center justify-between font-geist text-xl font-bold text-[#16232F]">
                    <span>Total</span>
                    <span>$49.50</span>
                  </div>
                </div>
                <button className="w-full rounded-2xl bg-[#F0ECE4] p-4 font-geist text-base font-bold text-[#16232F]">
                  Print check
                </button>
                <button className="w-full rounded-2xl bg-[#18A5B5] p-4 font-geist text-base font-bold text-white">
                  Mark paid &amp; close
                </button>
              </DrawerFooter>
            </DrawerContent>
          </Drawer>
        ))}
      </div>
    </div>
  );
}
