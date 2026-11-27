import { useState } from "react";
import { usePageRecentOrdersList } from "../hooks/usePageRecentOrdersList";
import type { ReportDateRange } from "../interface/dailySalesSummary";
import type { RecentOrdersResponse, ReportOrderType } from "../interface/recentOrders";


function TableRowData(orderInfo: RecentOrdersResponse) {
  return (
    <tr className="border-b border-[#e5e9ec] last:border-b-0">
      <td className="w-1/4 p-4 text-left align-middle  font-medium font-geist text-lg text-[#16232F]">#ORD-{orderInfo.orderId}</td>
      <td className="w-1/4 p-4 text-left align-middle  font-medium font-geist text-lg text-[#16232F]">
        {orderInfo.type === "TAKEAWAY" ? (
          <span className="font-geist text-[0.90rem] bg-[#a5570428] font-semibold text-[#A55704] p-3 rounded-base">
            TakeAway
          </span>
        ) : (
          <span className="font-geist text-[0.90rem] bg-[#B9D17528] font-semibold text-[#B9D175] p-3 rounded-base">
            Dine-In
          </span>
        )}
      </td>
      <td className="w-1/4 p-4 text-left align-middle  font-medium font-geist text-lg text-[#16232F]">{orderInfo.time}</td>
      <td className="w-1/4 p-4 text-left align-middle  font-medium font-geist text-lg text-[#16232F]">{orderInfo.amount} MAD</td>
    </tr>
  );
}

export default function TableReportOrder({ dateRange }: { dateRange: ReportDateRange }) {

  const [page, setPage] = useState(0);
  const size = 8;
  const [type , setType] = useState<ReportOrderType>("ALL");

  const pagesRecent = usePageRecentOrdersList(page, size, dateRange, type);
  if (pagesRecent.isLoading) {
    return <div>Loading...</div>
  }
  else if (pagesRecent.isError) {
    return <div>Error: {pagesRecent.error.message}</div>
  }
  const data = pagesRecent.data;

  const goToPrevious = () => {
    if (page - 1 < 0)
      return;
    setPage(page - 1);
  };
  const goToNext = () => {
    const totalPages = data?.page.totalPages ?? 0;
    if (page + 1 >= totalPages)
      return;
    setPage(page + 1);
  };

  const handleTypeChange = (newType: ReportOrderType) => {
    setType(newType);
    setPage(0); // Reset to the first page when changing the type
  };

  return (
    <div className="w-full rounded-base bg-white">
      <section className="m-3 flex flex-col items-stretch justify-between md:m-4 md:flex-row md:items-center">
        <h3 className="font-geist text-xl font-semibold text-[#16232F]">Recent paid orders</h3>
        <div  className="grid grid-cols-3 gap-2 py-2 px-0 md:flex md:flex-row md:px-3 rounded-base">
          <button
            className={`min-h-11 rounded-base border px-2 py-2 md:min-h-0 md:px-5  font-geist text-xs md:text-base font-medium text-[#1D2430]  cursor-pointer  ${type === "ALL" ? "bg-[#C43E18] text-white" : "bg-white"}`}
            // disabled={page === 0}
            onClick={() => handleTypeChange("ALL")}
          >
            All
          </button>
          <button
             className={`min-h-11 rounded-base border px-2 py-2 md:min-h-0 md:px-5 font-geist text-xs md:text-base font-medium text-[#1D2430] cursor-pointer ${type === "TAKEAWAY" ? "bg-[#C43E18] text-white" : "bg-white"}`}
            // disabled={page === 0}
            onClick={() => handleTypeChange("TAKEAWAY")}
          >
            TAKEAWAY
          </button>
          <button
             className={`min-h-11 rounded-base border px-2 py-2 md:min-h-0 md:px-5 font-geist text-xs md:text-base font-medium text-[#1D2430] cursor-pointer  ${type === "DINE_IN" ? "bg-[#C43E18] text-white" : "bg-white"}`}
            // disabled={page === 0}
            onClick={() => handleTypeChange("DINE_IN")}
          >
            DINE-IN
          </button>
        </div>
      </section>
      <div role="region" aria-label="Paid orders table, scroll for more columns" tabIndex={0} className="mr-2 max-w-full md:mr-0 md:max-w-none overflow-x-auto ml-2">
        <table className="min-w-[640px] md:min-w-0 w-full table-fixed border-collapse">
          <thead>
            <tr className="border-b border-[#e5e9ec] bg-[#F9FAFB]">
              <th className="w-1/4 p-4 text-left font-geist text-base font-medium text-[#9CA3AF]">Order</th>
              <th className="w-1/4 p-4 text-left font-geist text-base font-medium text-[#9CA3AF]">Type / table</th>
              <th className="w-1/4 p-4 text-left font-geist text-base font-medium text-[#9CA3AF]">Paid at</th>
              <th className="w-1/4 p-4 text-left font-geist text-base font-medium text-[#9CA3AF]">Amount</th>
            </tr>
          </thead>
          <tbody>
            {data?.content.map((order) => (
              <TableRowData key={order.orderId} {...order} />
            ))}
          </tbody>
        </table>
        <div className="flex flex-col items-stretch justify-between gap-3 border-t border-[#E2E2E2] px-4 py-4 sm:flex-row sm:items-center sm:px-5">
          <div className="text-left font-geist text-sm font-medium text-[#58606A] sm:text-[0.95rem]">
            {data?.page.totalPages ? `Page ${data.page.number + 1} of ${data.page.totalPages}` : "No paid orders in this date range"}
          </div>

          <div className="flex items-center justify-center gap-3">
            <button
              type="button"
              onClick={goToPrevious}
              disabled={page === 0}
              className="w-full rounded-base border border-[#D7D7D7] bg-white p-4 font-geist text-xs md:text-base font-medium text-[#1D2430] transition enabled:active:bg-[#F1F3F5] disabled:cursor-not-allowed disabled:opacity-40 sm:w-auto"
            >
              Previous
            </button>

            <button
              type="button"
              onClick={goToNext}
              disabled={page + 1 >= (data?.page.totalPages ?? 0)}
              className="w-full rounded-base bg-[#FF5A36] p-4 font-geist text-base font-medium text-white transition enabled:active:bg-[#e3372e] disabled:cursor-not-allowed disabled:opacity-40 sm:w-auto "
            >
              Next
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
