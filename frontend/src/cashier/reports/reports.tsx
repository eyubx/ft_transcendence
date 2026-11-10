import { Check, ClipboardList, Download, ShoppingBag, Utensils, Wallet } from "lucide-react";
import TableReportOrder from "./tableReportOrder";


function ExportButton() {
  return (
    <button className="flex min-h-15.75 cursor-pointer items-center justify-center gap-2 rounded-lg border bg-white px-2.5 font-geist text-base transition-colors hover:bg-[#f0f0f0] active:bg-(--color-primary)">
      <Download className="size-6" />
      <p className="font-geist text-base text-[#1E293B]">Export shift report</p>
    </button>
  );
}


export function Reports() {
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
        <section className="flex min-h-46 overflow-hidden rounded-lg  bg-[#561B0B] p-[1.6rem] text-white ">
          <div className=" flex w-full flex-col justify-between">
            <div className="flex items-center justify-between">
              <h2 className="font-geist text-base font-semibold text-[#D8E5EF]">Total sales</h2>
              <Wallet className="size-5 text-[#B9C9D4]" />
            </div>
            <p className="font-geist text-[2.6rem] leading-none font-bold tracking-tight">MAD 3,165.00</p>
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
          <p className="font-geist text-[2.6rem] leading-none font-bold tracking-tight text-[#162B3A]">18</p>
          <p className="font-geist text-sm text-[#365C7D]">12 dine-in&nbsp;&nbsp;·&nbsp;&nbsp;6 takeaway</p>
        </section>
        <section className="flex min-h-46 flex-col justify-between rounded-[18px] border border-[#D5DEE5] bg-white p-[1.6rem]">
          <div className="flex items-center gap-4">
            <div className="flex size-11 shrink-0 items-center justify-center rounded-xl border border-[#D8E3EA] bg-[#F1F5F9] text-[#526D82]">
              <Utensils className="size-5" />
            </div>
            <div className="min-w-0 flex-1">
              <p className="font-geist text-lg font-medium text-[#365C7D]">Dine-in</p>
              <p className="font-geist text-base text-[#526D82]">12 orders</p>
            </div>
            <p className="font-geist text-lg font-semibold text-[#163C5B]">MAD 2,570.00</p>
            <p className="w-12 text-right font-geist text-base text-[#526D82]">81%</p>
          </div>

          <div className="flex items-center gap-4">
            <div className="flex size-11 shrink-0 items-center justify-center rounded-xl border border-[#EAD9CF] bg-[#FCF5F0] text-[#C45B32]">
              <ShoppingBag className="size-5" />
            </div>
            <div className="min-w-0 flex-1">
              <p className="font-geist text-lg font-medium text-[#365C7D]">Takeaway</p>
              <p className="font-geist text-base text-[#526D82]">6 orders</p>
            </div>
            <p className="font-geist text-lg font-semibold text-[#163C5B]">MAD 595.00</p>
            <p className="w-12 text-right font-geist text-base text-[#526D82]">19%</p>
          </div>

          <div className="flex h-3 w-full overflow-hidden rounded-full bg-[#D4A184]">
            <div className="w-[81%] bg-[#45677C]" />
          </div>
        </section>
      </div>
      <TableReportOrder />
    </div>
  );
}