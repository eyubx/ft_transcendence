import { Check} from "lucide-react";

export default function NotificationRowBox()
{
   return ( 
   <div className="flex flex-row gap-2 rounded-lg border border-[#e0e7ee] bg-[#f9f4f3] p-5 ">
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1">
              <h3 className="text-2xl leading-8 font-bold">T-09</h3>
              <span className="text-sm leading-8 whitespace-nowrap text-[#61788e] sm:text-lg">
                5 min ago
              </span>
            </div>
            <p className="mt-3 text-xl font-normal leading-7 text-[#59758d] ">
              T-09 is requesting a waiter
            </p>
            <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-[1.12fr_1fr] sm:gap-3.75">
              <button
                type="button"
                className="flex min-h-14 cursor-pointer items-center justify-center gap-3 rounded-xl bg-[#B83B17] px-4 text-base font-bold text-white "
              >
                <Check className="size-6" strokeWidth={1.8} />
                Acknowledge
              </button>
              <button
                type="button"
                className="flex min-h-14 items-center justify-center gap-3 rounded-xl border border-[#d8e2ea] bg-white px-4 text-base font-bold text-[#6e3c3c] cursor-pointer "
              >
                Dismiss
              </button>
            </div>
          </div>
    </div>)
}