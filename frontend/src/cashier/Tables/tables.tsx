
type TablesProps = {
    id : string;
    numberOrder : number;
    status : "Available" | "Waiter Requested" | "Ready for pickup";
    time : string;
    price : number;
};

import { Clock3, DollarSign, UserRound } from "lucide-react";

const tables : TablesProps[] = Array.from({length : 15}, (_, index) => ({
    id : (index + 1).toString(),
    numberOrder : index % 2 === 0 ? (index % 11) + 1 : 4000 + index,
    status : index % 3 === 0
        ? "Available"
        : index % 2 === 0
            ? "Waiter Requested"
            : "Ready for pickup",
    time : `${(index % 5) + 1}m ago`,
    price : (index % 10) * 5 + 10,
}));

export default function Tables()
{
    return (
        <div className="flex h-full flex-col  p-4 gap-4" >
            <div className= "w-full h-16 flex flex-row items-center justify-between ">
                <div className="flex flex-col items-start justify-start ">
                    <h2 className="font-geist font-bold  text-3xl text-[#1e293b] ">Table Management</h2>
                    <p className="font-geist font-regular text-base text-[#64748B]">Main Dining Room floor plan and statuses.</p>
                </div>
                <div className="flex h-full flex-row gap-4  justify-center items-center ">
                    <div className=" flex h-11 w-36 justify-center items-center  bg-(--color-avilable) rounded-xl">
                        <p className="font-geist font-semibold text-base text-white">Available (12)</p>
                    </div>
                    <div className=" flex h-11 w-36 justify-center items-center  bg-(--color-occupied) rounded-xl">
                        <p className="font-geist font-semibold text-base text-white" >Occupied (8)</p>
                    </div>
                    <div className=" flex h-11 w-44 justify-center items-center bg-(--color-needsAttention) rounded-xl">
                        <p className="font-geist font-semibold text-base text-white">Needs Attention (2)</p>
                    </div>
                </div>
            </div>
            <div className="grid  grid-cols-1 content-start gap-4 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-5">
                {tables.map((table) => {
                    const needsAttention = table.status === "Waiter Requested";
                    const isOccupied = table.status === "Ready for pickup";
                    const cardColor = needsAttention
                        ? "bg-[var(--color-needsAttention)] text-white shadow-red-200/50"
                        : isOccupied
                            ? "bg-[var(--color-occupied)] text-white shadow-orange-200/50"
                            : "bg-white text-[#334155]";

                    return (
                        <div
                            key={table.id}
                            className={`flex min-h-36 flex-col justify-between rounded-2xl p-5 shadow-lg ${cardColor}`}
                        >
                            <div className="flex items-center justify-between">
                                <h3 className="text-2xl font-bold">T-{table.id.padStart(2, "0")}</h3>
                                <span className="text-xs font-semibold uppercase opacity-80">
                                    {table.status === "Waiter Requested"
                                        ? "Attention"
                                        : table.status === "Ready for pickup"
                                            ? "Occupied"
                                            : "Available"}
                                </span>
                            </div>
                            <div className="flex items-center justify-between text-sm">
                                <span className="flex items-center gap-1.5">
                                    <UserRound size={16} />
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
                })}
            </div>

        </div> 
    );
}

