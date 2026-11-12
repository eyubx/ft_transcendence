import { Check, ClipboardList, Download, ShoppingBag, Utensils, Wallet } from "lucide-react";
import TableReportOrder from "./tableReportOrder";
import { useDailySalesSummary } from "../hooks/useDailySalesSummary";
import { da } from "zod/v4/locales";


function ExportButton() {
  return (
    <button className="flex min-h-15.75 cursor-pointer items-center justify-center gap-2 rounded-lg border bg-white px-2.5 font-geist text-base transition-colors hover:bg-[#f0f0f0] active:bg-(--color-primary)">
      <Download className="size-6" />
      <p className="font-geist text-base text-[#1E293B]">Export shift report</p>
    </button>
  );
}


export function Reports() {
  const query = useDailySalesSummary();
  if (query.isLoading) {
    return <div>Loading...</div>
  }
  else if (query.isError) {
    return <div>Error: {query.error.message}</div>
  }
  const data = query.data;
  const dineInPercent = data && data.totalSales > 0
  ? Math.round((data.totalDineInSales / data.totalSales) * 100) : 0;
  const TakeawayPercent = data && data.totalSales > 0 ? Math.round((data.totalTakeawaySales/ data.totalSales) * 100) : 0;
  
  return (
    <div className="flex h-full w-full flex-col gap-4 px-7">
      <div className="flex w-full items-center justify-between gap-4 mt-3">
        <section className="flex flex-col items-start gap-1">
          <h1 className="font-geist text-4xl font-semibold text-black">Sales &amp; Reports</h1>
          <p className="font-geist text-base font-normal text-[#64748B]">View your sales and reports</p>
        </section>
        <div><ExportButton /> </div>
      </div>
      <div className="grid w-full grid-cols-1 gap-4 xl:grid-cols-3 ">
        <section className="flex min-h-46 overflow-hidden rounded-lg  bg-[#561B0B] p-6 text-white ">
          <div className=" flex w-full flex-col justify-between">
            <div className="flex items-center justify-between">
              <h2 className="font-geist text-base font-semibold text-[#D8E5EF]">Total sales</h2>
              <Wallet className="size-5 text-[#B9C9D4]" />
            </div>
            <p className="font-geist text-[2.6rem] font-bold ">{data?.totalSales || 0} MAD</p>
            <p className="flex items-center gap-2 font-geist text-sm text-[#D8E5EF]">
              <span className="flex size-5 items-center justify-center rounded-full bg-[#355466]">
                <Check className="size-3" />
              </span>
              Paid orders in this shift
            </p>
          </div>
        </section>

        <section className="flex min-h-46 flex-col justify-between rounded-[18px] border border-[#D5DEE5] bg-white p-[1.6rem]">
          <div className="flex items-start justify-between">
            <h2 className="font-geist text-base font-medium text-[#365C7D]">Paid orders</h2>
            <ClipboardList className="size-5" />
          </div>
          <p className="font-geist text-[2.6rem]  font-bold  text-[#162B3A]">{data?.totalOrders || 0}</p>
          <p className="font-geist text-sm text-[#365C7D]">{data?.countDineInOrders || 0} dine-in&nbsp;&nbsp;·&nbsp;&nbsp;{data?.countTakeawayOrders || 0} takeaway</p>
        </section>
        <section className="flex min-h-46 flex-col justify-between rounded-[18px] border border-[#D5DEE5] bg-white p-[1.6rem]">
          <div className="flex items-center gap-4">
            <div className="flex size-11 shrink-0 items-center justify-center rounded-xl border border-[#D8E3EA] bg-[#F1F5F9] text-[#526D82]">
              <Utensils className="size-5" />
            </div>
            <div className="min-w-0 flex-1">
              <p className="font-geist text-lg font-medium text-[#365C7D]">Dine-in</p>
              <p className="font-geist text-base text-[#526D82]">{data?.countDineInOrders || 0} orders</p>
            </div>
            <p className="font-geist text-lg font-semibold text-[#163C5B]">{data?.totalDineInSales || 0} MAD</p>
            <p className="w-12 text-right font-geist text-base text-[#526D82]">{dineInPercent}%</p>
          </div>

          <div className="flex items-center gap-4">
            <div className="flex size-11 shrink-0 items-center justify-center rounded-xl border border-[#EAD9CF] bg-[#FCF5F0] text-[#C45B32]">
              <ShoppingBag className="size-5" />
            </div>
            <div className="min-w-0 flex-1">
              <p className="font-geist text-lg font-medium text-[#365C7D]">Takeaway</p>
              <p className="font-geist text-base text-[#526D82]">{data?.countTakeawayOrders || 0} orders</p>
            </div>
            <p className="font-geist text-lg font-semibold text-[#163C5B]">{data?.totalTakeawaySales} MAD</p>
            <p className="w-12 text-right font-geist text-base text-[#526D82]">{TakeawayPercent}%</p>
          </div>

          <div className="flex h-3 w-full overflow-hidden rounded-full bg-[#D4A184]">
            <div className=" bg-[#45677C]"  style={{width: `${dineInPercent}%`}}/>
          </div>
        </section>
      </div>
      <TableReportOrder />
    </div>
  );
}