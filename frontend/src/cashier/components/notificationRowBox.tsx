import { Check } from "lucide-react";
import useTablesAttention from "@/cashier/hooks/useTablesAttention";
import type { RestaurantTablesInfo } from "@/cashier/interface/restaurantTable";

export default function NotificationRowBox({ table }: { table: RestaurantTablesInfo }) {
  const acknowledge = useTablesAttention();

  return (
    <div className="wrap-anywhere rounded-base border border-[#e0e7ee] bg-[#F8FAFC] p-3 md:wrap-normal md:p-5">
      <h3 className="text-2xl leading-8 font-bold">{table.name}</h3>
      <p className="mt-3 text-xl font-normal leading-7 text-[#59758d]">
        {table.name} is requesting a waiter
      </p>
      <button
        type="button"
        disabled={acknowledge.isPending}
        onClick={() => acknowledge.mutate(table.id)}
        className="mt-5 flex min-h-14 w-full cursor-pointer items-center justify-center gap-3 rounded-base bg-[#B83B17] px-4 text-base font-bold text-white disabled:opacity-60 sm:w-auto"
      >
        <Check className="size-6" strokeWidth={1.8} aria-hidden="true" />
        {acknowledge.isPending ? "Acknowledging…" : "Acknowledge"}
      </button>
      {acknowledge.isError && (
        <p className="mt-3 text-sm font-medium text-red-700" role="alert">
          Could not acknowledge the request. Please try again.
        </p>
      )}
    </div>
  );
}
