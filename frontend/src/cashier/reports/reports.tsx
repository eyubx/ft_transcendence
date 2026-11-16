import { useState } from "react";
import { CalendarDays, Check, ClipboardList, Download, ShoppingBag, Utensils, Wallet } from "lucide-react";
import { Popover, PopoverContent, PopoverTitle, PopoverTrigger } from "@/app/components/ui/popover";
import TableReportOrder from "./tableReportOrder";
import { useDailySalesSummary } from "../hooks/useDailySalesSummary";
import { useExportOrdersCsv } from "../hooks/useExportOrdersCsv";
import type { ReportDateRange } from "../interface/dailySalesSummary";
import { useIsMobile } from "@/app/hooks/use-mobile";

const TODAY_RANGE: ReportDateRange = { startDate: "", endDate: "" };

function ReportDatePicker({dateRange,onChange}: {
  dateRange: ReportDateRange;
  onChange: (dateRange: ReportDateRange) => void;
}) {
  const [open, setOpen] = useState(false);
  const isMobile = useIsMobile(); 
  const [draft, setDraft] = useState(dateRange);
  const invalidRange = Boolean(draft.startDate && draft.endDate && draft.endDate < draft.startDate);
  const canApply = Boolean(draft.startDate && draft.endDate && !invalidRange);
  const label = dateRange.startDate && dateRange.startDate !== dateRange.endDate
    ? [dateRange.startDate, dateRange.endDate].join(" – ")
    : dateRange.startDate || "Today";

  function apply(nextRange: ReportDateRange) {
    onChange(nextRange);
    setOpen(false);
  }

  return (
    <Popover open={open && !isMobile} onOpenChange={(nextOpen) => {
      if (nextOpen) setDraft(dateRange);
      setOpen(nextOpen);
    }}>
      <PopoverTrigger
        className="flex min-h-15.75 cursor-pointer items-center gap-2 rounded-lg border bg-white px-3 font-geist text-base text-[#1E293B] transition-colors "
        aria-label={`Report date range: ${label}`}
      >
        <CalendarDays className="size-5" aria-hidden="true" />
        <span>{label}</span>
      </PopoverTrigger>
      <PopoverContent align="end" className="w-80 max-w-[calc(100vw-2rem)] gap-3 p-4">
        <PopoverTitle>Report date range</PopoverTitle>
        <form className="grid gap-3" onSubmit={(event) => {
          event.preventDefault();
          if (canApply) apply(draft);
        }}>
          <label className="grid gap-1.5 text-sm font-medium">
            Start date
            <input
              type="date"
              value={draft.startDate}
              onChange={(event) => setDraft({ ...draft, startDate: event.target.value })}
              className="min-h-12 min-w-0 rounded-lg border bg-white px-3 text-base text-[#1E293B]"
            />
          </label>
          <label className="grid gap-1.5 text-sm font-medium">
            End date
            <input
              type="date"
              value={draft.endDate}
              min={draft.startDate || undefined}
              onChange={(event) => setDraft({ ...draft, endDate: event.target.value })}
              className="min-h-12 min-w-0 rounded-lg border bg-white px-3 text-base text-[#1E293B]"
            />
          </label>
          {invalidRange && (
            <p role="alert" className="text-sm text-red-700">
              End date must be on or after the start date.
            </p>
          )}
          <div className="flex justify-end gap-2">
            <button type="button"  onClick={() => apply(TODAY_RANGE)} className="min-h-12 rounded-lg border px-3">
              Today
            </button>
            <button type="submit" disabled={!canApply} className="min-h-12 rounded-lg bg-[#561B0B] px-4 font-medium text-white ">
              Apply
            </button>
          </div>
        </form>
      </PopoverContent>
    </Popover>
  );
}

function ExportButton({ dateRange }: { dateRange: ReportDateRange }) {
  const exportOrdersMutation = useExportOrdersCsv();

  return (
    <div>
      <button
        type="button"
        onClick={() => exportOrdersMutation.mutate(dateRange)}
        disabled={exportOrdersMutation.isPending}
        className="flex min-h-15.75 cursor-pointer items-center justify-center gap-2 rounded-lg border bg-white px-2.5 font-geist text-base transition-colors hover:bg-[#f0f0f0] active:bg-(--color-primary)"
      >
        <Download className="size-6" aria-hidden="true" />
        {exportOrdersMutation.isPending ? "Exporting…" : "Export CSV"}
      </button>
      {exportOrdersMutation.isError && (
        <p role="alert" className="mt-1 text-sm text-red-700">Could not export the report.</p>
      )}
    </div>
  );
}

export function Reports() {
  const [dateRange, setDateRange] = useState<ReportDateRange>(TODAY_RANGE);
  const query = useDailySalesSummary(dateRange);
  const data = query.data;
  const dineInPercent = data && data.totalSales > 0
  ? Math.round((data.totalDineInSales / data.totalSales) * 100) : 0;
  const TakeawayPercent = data && data.totalSales > 0 ? Math.round((data.totalTakeawaySales/ data.totalSales) * 100) : 0;
  
  if (query.isLoading) {
    return (<div className="flex flex-col items-center justify-center gap-6 h-full">
        <img src="/images/images-Cashier/restaurant-sales-loading.gif" alt="Loading" className="h-100 w-120" />
        <p className="font-geist font-semibold text-4xl text-[#1E293B]">Loading sales summary…</p>
      </div>)
  }
  if (query.isError) {
    return (<div className="flex flex-col items-center justify-center gap-6 h-full">
        <img src="/images/images-Cashier/restaurant-report-error.gif" alt="Loading" className="h-100 w-120" />
        <p className="font-geist font-semibold text-4xl text-[#1E293B]">Error fetching Reports: {query.error.message}</p>
      </div>)
  }
  return (
    <div className="flex h-full w-full flex-col gap-4 px-7">
      <div className="mt-3 flex w-full flex-wrap items-center justify-between gap-4">
        <section className="flex flex-col items-start gap-1">
          <h1 className="font-geist text-4xl font-semibold text-black">Sales &amp; Reports</h1>
          <p className="font-geist text-base font-normal text-[#64748B]">View your sales and reports</p>
        </section>
        <div className="flex flex-wrap items-start gap-2">
          <ReportDatePicker dateRange={dateRange} onChange={setDateRange} />
          <ExportButton dateRange={dateRange} />
        </div>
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
                Paid orders in the selected period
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
      <TableReportOrder key={`${dateRange.startDate}/${dateRange.endDate}`} dateRange={dateRange} />
    </div>
  );
}