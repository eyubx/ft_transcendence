import { useState } from "react";

type NotificationItem = {
  id: number;
  title: string;
  label: string;
  time: string;

};

const notificationData: NotificationItem[] = Array.from({ length: 42 }, (_, index) => ({
  id: index + 1,
  title: index % 2 === 0 ? `Table #${(index % 11) + 1}:` : `Order #${4000 + index}:`,
  label: index % 2 === 0 ? "Waiter Requested" : "Ready for pickup",
  time: `${(index % 5) + 1}m ago`,
 
}));

const PAGE_SIZE = 18;

export default function NotificationPage() {
  const [notifications] = useState(notificationData);
  const [page, setPage] = useState(1);

  const totalPages = Math.max(Math.ceil(notifications.length / PAGE_SIZE), 1);
  const safePage = Math.min(page, totalPages);
  const startIndex = (safePage - 1) * PAGE_SIZE;
  const currentPageItems = notifications.slice(startIndex, startIndex + PAGE_SIZE);

  const goToPrevious = () => setPage((prev) => Math.max(prev - 1, 1));
  const goToNext = () => setPage((prev) => Math.min(prev + 1, totalPages));

  return (
    <div className="flex min-h-full w-full items-center justify-center p-3 sm:p-4 lg:p-6">
      <div className="w-full max-w-5xl overflow-hidden rounded-[20px] border border-[#D8D7D7] bg-[#F6F7F9] shadow-[0_12px_30px_rgba(17,24,39,0.06)]">
        <div className="border-b border-[#E2E2E2] px-4 py-4 sm:px-6 sm:py-5">
          <h1 className="font-geist text-[1.6rem] font-bold leading-none tracking-[-0.04em] text-[#1D2430] sm:text-[2rem]">
            Notifications
          </h1>
        </div>

        <div className="divide-y divide-[#E9EBEE]">
          {currentPageItems.map((item) => (
            <div
              key={item.id}
              className="flex items-center px-3 py-3 sm:px-4 sm:py-4"
            >
              <div className="flex min-w-0 flex-1 items-center justify-between">
                <div className="min-w-0">
                  <p className="truncate font-geist text-sm font-bold leading-tight text-[#1B2430] sm:text-base lg:text-[1.14rem]">
                    {item.title} <span className="font-medium">{item.label}</span>
                  </p>
                  <p className="mt-1 font-geist text-[0.75rem] font-medium text-[#6B6F76] sm:text-[0.82rem]">
                    {item.time}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="flex flex-col items-stretch justify-between gap-3 border-t border-[#E2E2E2] px-4 py-4 sm:flex-row sm:items-center sm:px-5">
          <div className="text-left font-geist text-sm font-medium text-[#58606A] sm:text-[0.95rem]">
            Page {safePage} of {totalPages}
          </div>

          <div className="flex items-center justify-center gap-3">
            <button
              type="button"
              onClick={goToPrevious}
              disabled={safePage === 1}
              className="w-full rounded-lg border border-[#D7D7D7] bg-white px-4 py-2 font-geist text-sm font-medium text-[#1D2430] transition enabled:active:bg-[#F1F3F5] disabled:cursor-not-allowed disabled:opacity-40 sm:w-auto sm:text-[0.9rem]"
            >
              Previous
            </button>

            <button
              type="button"
              onClick={goToNext}
              disabled={safePage === totalPages}
              className="w-full rounded-lg bg-[#FF5A36] px-4 py-2 font-geist text-sm font-medium text-white transition enabled:active:bg-[#e3372e] disabled:cursor-not-allowed disabled:opacity-40 sm:w-auto sm:text-[0.9rem]"
            >
              Next
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
