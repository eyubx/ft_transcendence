import { useState } from "react";
import type { RestaurantTables } from "@/cashier/interface/restaurantTable";
import { useRestaurentTables } from "../hooks/useRestaurentTables";
import { handelColor } from "@/cashier/utils/handelColor";
import DrawerTableBoxOrder from "./drawerDataTable";
import type { RestaurantTablesInfo } from "@/cashier/interface/restaurantTable";
type TableFilter = "all" | "available" | "occupied" | "attention";

const handelStatusIcon = (status: boolean, needAttention: boolean): string => {
  if (needAttention)
    return "/images/icons-cashier/needAttantion.svg"
  else if (status)
    return "/images/icons-cashier/occupied.svg"
  else
    return "/images/icons-cashier/available.svg"
}


export function TableBox(table : RestaurantTablesInfo) {
  const colorStyle = handelColor(table.status, table.needAttention);
  return (
    <div
      key={table.id}
      className={`${table.status || table.needAttention ? "cursor-pointer" : "cursor-not-allowed"} flex min-h-36 flex-col justify-between rounded-2xl gap-3 p-5 ${colorStyle}`}
    >
      <div className="max-md:flex-wrap max-md:gap-2 flex items-center justify-between">
        <h3 className="text-2xl font-bold">{table.name.slice(0,20)}</h3>
        <span className="text-xs font-semibold uppercase opacity-80 font-giest">
          {table.needAttention
            ? "Need Attention"
            : !table.status
              ? "Available"
              : "Occupied"}
        </span>
      </div >
      <div className="flex items-center justify-center gap-2">
        <img
          src={handelStatusIcon(table.status, table.needAttention)}
          alt="Table Status"
          className={`size-25 shrink-0 object-contain ${table.status || table.needAttention ? "invert" : ""}`}
        />
      </div>
      <div className="max-md:flex-wrap max-md:gap-2 flex items-center justify-between text-sm">
        
      </div>
    </div>
  );
}

export default function Tables() {

  const [activeFilter, setActiveFilter] = useState<TableFilter>("all");
  const tablesQuery = useRestaurentTables();

  if (tablesQuery.isLoading) {
    return (
      <div className="flex flex-col items-center justify-center h-full gap-6">
        <img src="/images/images-Cashier/full-table-loading.gif" alt="Loading" className="max-md:h-auto max-md:max-w-full h-100 w-120" />
        <p className="font-geist font-semibold text-4xl text-[#1E293B]">Loading...</p>
      </div>
    )
  }
  if (tablesQuery.isError) {
    return (
      <div className="flex flex-col items-center justify-center h-full gap-6">
        <img src="/images/images-Cashier/leftover-dishes-error.gif" alt="Loading" className="max-md:h-auto max-md:max-w-full h-100 w-120" />
        <h1 className="font-geist font-semibold text-4xl text-[#1E293B]">Error loading tables : {tablesQuery.error.message}</h1>
      </div>
    )
  }

  if ((!tablesQuery.isSuccess && !tablesQuery.data) ) {
    return (
      <div className="flex items-center justify-center h-full">
        <p className="font-geist text-lg text-[#1E293B]">No tables available.</p>
      </div>
    )
  }

  const tablesData: RestaurantTables = tablesQuery.data;
  const filters: { value: TableFilter; label: string; count: number }[] = [
    { value: "all", label: "All tables", count: tablesData.tables.length },
    { value: "available", label: "Available", count: tablesData.availableCount },
    { value: "occupied", label: "Occupied", count: tablesData.occupiedCount },
    { value: "attention", label: "Needs attention", count: tablesData.needAttentionCount },
  ];
  
  const filteredTables = tablesData.tables.filter((table) => {
    switch (activeFilter) {
      case "available":
        return !table.status;
      case "occupied":
        return table.status;
      case "attention":
        return table.needAttention;
      default:
        return true;
    }
  });

  return (
    <div className="max-md:h-auto max-md:p-3 max-md:min-w-0 flex h-full flex-col  md:p-4 lg:p:7 gap-4">
      <div className="flex w-full flex-wrap items-center justify-between gap-4">
        <div className="max-md:shrink max-md:min-w-0 flex flex-col shrink-0 items-start justify-start ">
          <h2 className="font-geist font-bold  max-md:text-2xl text-4xl text-[#1e293b] ">
            Table Management
          </h2>
          <p className="font-geist font-regular text-base text-[#64748B]">
            Main Dining Room floor plan and statuses.
          </p>
        </div>
        <div  className="max-md:grid max-md:w-full max-md:grid-cols-2 max-md:[&_button]:px-2 max-md:[&_button]:text-sm flex flex-wrap items-center justify-end gap-2">
          {filters.map((filter) => {
            const isActive = activeFilter === filter.value;
            return (
              <button
                key={filter.value}
                type="button"
                onClick={() => setActiveFilter(filter.value)}
                className={`flex min-h-15.75 cursor-pointer items-center justify-center gap-[10.8px] rounded-[10.8px] border  px-4.5 font-geist text-[16.2px]  transition-colors  ${isActive
                  ? "border-[#C43E18] bg-[#98431f] font-semibold text-white"
                  : filter.value === "attention"
                    ? "border-[#edae91] bg-[#FFFAF6] text-[#BC4215] "
                    : "border-[#DAE3EB] bg-white text-[#64748B] "
                  }`}
              >
                {filter.label}
                <span className={`flex h-[30.6px] min-w-[30.6px] items-center justify-center rounded-lg  px-[7.2px] ${isActive ? "bg-white/10 text-white" : "bg-[#EFF4F7] text-[#526D82]"}`}>
                  {filter.count}
                </span>
              </button>
            );
          })}
        </div>
      </div>
      <div className="max-md:grid-cols-1 grid grid-cols-2 content-start gap-4 lg:grid-cols-4 xl:grid-cols-5">
        {filteredTables.map((table) => (

          <DrawerTableBoxOrder
            key={table.id}
            children={<TableBox {...table} />}
            table={table}
          />
        ))}
      </div>
      {filteredTables.length === 0 && (
        <p className="py-8 text-center font-geist text-base text-[#64748B]">
          No tables match this filter.
        </p>
      )}
    </div>
  );
}
