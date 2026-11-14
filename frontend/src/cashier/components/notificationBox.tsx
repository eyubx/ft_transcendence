import {X } from "lucide-react";
import NotificationRowBox from "@/cashier/components/notificationRowBox";

export default function NotificationBox() {
  return (
    <section className="w-full bg-white p-5 font-sans text-[#1c3040] sm:p-9">
      <header>
        <div className="flex items-center justify-between gap-4">
          <h2 className="text-[26px] leading-10 font-bold tracking-tight sm:text-[32px]">
            Waiter requests
          </h2>
          <button
            type="button"
            aria-label="Close waiter requests"
            className="flex size-10 shrink-0 items-center justify-center rounded-full text-[#657b8c] transition-colors hover:bg-[#f2f6f9] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#233e50]"
          >
            <X className="size-6" strokeWidth={1.8} />
          </button>
        </div>
        <p className="mt-3 text-base pb-4 text-[#61788e] sm:text-xl">
          2 tables need attention. Acknowledge after arranging help.
        </p>
      </header>

      <NotificationRowBox />
    </section>
  );
}
