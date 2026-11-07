import { Skeleton } from "@/app/components/ui/skeleton";

export default function MovementTimelineSkeleton() {
  return (
    <div
      aria-busy="true"
      className="overflow-hidden rounded-xl border border-[#E5E7EB] bg-white"
    >
      <p role="status" className="sr-only">
        Loading stock movements…
      </p>
      <ol aria-hidden="true" className="divide-y divide-[#F1F5F9]">
        {Array.from({ length: 4 }, (_, index) => (
          <li key={index} className="px-3 py-3 sm:px-4 sm:py-4">
            <div className="grid min-w-0 grid-cols-[2.5rem_minmax(0,1fr)_auto] gap-x-3 gap-y-2 sm:grid-cols-[2.5rem_minmax(0,1fr)_auto_auto] sm:gap-x-4">
              <Skeleton className="row-span-2 size-10 rounded-xl bg-[#F1F5F9] motion-reduce:animate-none" />
              <div className="col-start-2 row-start-1 flex gap-2">
                <Skeleton className="h-4 w-32 bg-[#F1F5F9] motion-reduce:animate-none" />
                <Skeleton className="h-5 w-16 rounded-md bg-[#F1F5F9] motion-reduce:animate-none" />
              </div>
              <div className="col-start-3 row-span-2 row-start-1 space-y-1">
                <Skeleton className="ml-auto h-5 w-12 bg-[#F1F5F9] motion-reduce:animate-none" />
                <Skeleton className="ml-auto h-3 w-20 bg-[#F1F5F9] motion-reduce:animate-none" />
              </div>
              <Skeleton className="col-start-2 row-start-2 h-4 w-48 max-w-full bg-[#F1F5F9] motion-reduce:animate-none" />
              <div className="col-span-3 row-start-3 flex items-center justify-end gap-1.5 border-t border-[#F1F5F9] pt-2 sm:col-span-1 sm:col-start-4 sm:row-span-2 sm:row-start-1 sm:flex-col sm:items-end sm:justify-center sm:gap-1 sm:border-l sm:border-t-0 sm:border-[#F1F5F9] sm:pl-5 sm:pt-0">
                <Skeleton className="h-3 w-20 bg-[#F1F5F9] motion-reduce:animate-none" />
                <Skeleton className="h-3 w-12 bg-[#F1F5F9] motion-reduce:animate-none" />
              </div>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
