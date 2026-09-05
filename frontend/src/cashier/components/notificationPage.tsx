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

const PAGE_SIZE = 14;

export default function NotificationPage() {
  const [notifications, setNotifications] = useState(notificationData);
  const [page, setPage] = useState(1);

  const totalPages = Math.ceil(notifications.length / PAGE_SIZE);
  const startIndex = (page - 1) * PAGE_SIZE;
  const currentPageItems = notifications.slice(startIndex, startIndex + PAGE_SIZE);

  const goToPrevious = () => setPage((prev) => Math.max(prev - 1, 1));
  const goToNext = () => setPage((prev) => Math.min(prev + 1, totalPages));

  return (
    <div className="flex min-h-screen items-center justify-center p-4 -mt-8" >
      <div className="w-full  rounded-[20px] border border-[#D8D7D7] bg-[#F6F7F9] ">
        <div className="border-b border-[#E2E2E2] px-5 py-4 sm:px-6">
          <h1 className="font-geist text-[2rem] font-bold leading-none tracking-[-0.04em] text-[#1D2430]">
            Notifications
          </h1>
        </div>

        <div className="space-y-1 p-2 sm:p-3">
          {currentPageItems.map((item) => (
            <div
              key={item.id}
              className="flex items-center   px-3 py-3  "
            >


              <div className="flex min-w-0 flex-1 items-center justify-between ">
                <div className="min-w-0">
                  <p className="truncate font-geist text-[1.14rem] font-bold leading-tight text-[#1B2430]">
                    {item.title} <span className="font-medium">{item.label}</span>
                  </p>
                  <p className="mt-1 font-geist text-[0.82rem] font-medium text-[#6B6F76]">
                    {item.time}
                  </p>
                </div> 
              </div>
            </div>
          ))}
        </div>

        <div className="flex flex-col gap-4 border-t border-[#E2E2E2] px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="text-center font-geist text-[0.95rem] font-medium text-[#58606A] sm:text-left">
            Page {page} of {totalPages}
          </div>

          <div className="flex items-center justify-center gap-3">
            <button
              type="button"
              onClick={goToPrevious}
              disabled={page === 1}
              className="rounded-lg border border-[#D7D7D7] bg-white px-4 py-2 font-geist text-[0.9rem] font-medium text-[#1D2430] transition enabled:active:bg-[#F1F3F5] disabled:cursor-not-allowed disabled:opacity-40"
            >
              Previous
            </button>

            <button
              type="button"
              onClick={goToNext}
              disabled={page === totalPages}
              className="rounded-lg bg-[#FF5A36] px-4 py-2 font-geist text-[0.9rem] font-medium text-white transition enabled:active:bg-[#e3372e] disabled:cursor-not-allowed disabled:opacity-40"
            >
              Next
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
