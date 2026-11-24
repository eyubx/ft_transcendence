import { X } from "lucide-react";
import { DialogClose, DialogDescription, DialogTitle } from "@/app/components/ui/dialog";
import NotificationRowBox from "@/cashier/components/notificationRowBox";
import { useControleTable } from "@/cashier/store/useControleTable";

export default function NotificationBox() {
  const tables = useControleTable((state) => state.attentionTables);

  return (
    <section className="max-md:p-4 max-md:[&_h2]:text-xl w-full bg-white p-5 font-sans text-[#1c3040] sm:p-9">
      <header>
        <div className="flex items-center justify-between gap-4">
          <DialogTitle className="text-[26px] leading-10 font-bold tracking-tight sm:text-[32px]">
            Waiter requests
          </DialogTitle>
          <DialogClose
            type="button"
            aria-label="Close waiter requests"
            className="flex size-10 shrink-0 items-center justify-center rounded-full text-[#657b8c] transition-colors hover:bg-[#f2f6f9] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#233e50]"
          >
            <X className="size-6" strokeWidth={1.8} />
          </DialogClose>
        </div>
        <DialogDescription className="mt-3 pb-4 text-base text-[#61788e] sm:text-xl">
          {tables.length === 0
            ? "No tables need attention."
            : `${tables.length} ${tables.length === 1 ? "table needs" : "tables need"} attention. Acknowledge after arranging help.`}
        </DialogDescription>
      </header>

      <div className="grid gap-3">
        {tables.map((table) => <NotificationRowBox key={table.id} table={table} />)}
      </div>
    </section>
  );
}
