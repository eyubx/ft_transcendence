import { Skeleton } from "@/app/components/ui/skeleton";

export default function MovementHistorySkeleton() {
  return (
    <div className="bg-white">
      <p role="status" className="sr-only">Loading stock movements…</p>
      <ol aria-hidden="true" className="divide-y divide-[#F1F5F9]">
        {[0, 1, 2, 3].map((row) => (
          <li key={row} className="grid grid-cols-[2.5rem_minmax(0,1fr)_auto] gap-3 px-3 py-4 sm:px-4">
            <Skeleton className="row-span-2 size-10 rounded-md bg-[#F1F5F9] motion-reduce:animate-none" />
            <div className="space-y-2">
              <Skeleton className="h-4 w-40 max-w-full bg-[#F1F5F9] motion-reduce:animate-none" />
              <Skeleton className="h-3 w-52 max-w-full bg-[#F1F5F9] motion-reduce:animate-none" />
            </div>
            <div className="space-y-2">
              <Skeleton className="h-5 w-14 bg-[#F1F5F9] motion-reduce:animate-none" />
              <Skeleton className="h-3 w-20 bg-[#F1F5F9] motion-reduce:animate-none" />
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
