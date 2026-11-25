import Steps from "rc-steps";
import "rc-steps/assets/index.css";
import "./StatusOrder.css";
import { Check, ReceiptText, ShoppingBag, Utensils, X } from "lucide-react";
import { useOrderStatus } from "../store/useOrderStatus";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/app/components/ui/dialog";

const steps = [
  { title: "Received" },
  { title: "Preparing" },
  { title: "Ready" },
];

const statuses: Record<string, { label: string; color: string; step: number }> = {
  IDLE: { label: "Received", color: "bg-orange-50 text-orange-700", step: 0 },
  PREPARING: { label: "Preparing", color: "bg-orange-50 text-orange-700", step: 1 },
  PREPARED: { label: "Ready", color: "bg-emerald-50 text-emerald-700", step: 2 },
  SERVED: { label: "Served", color: "bg-emerald-50 text-emerald-700", step: 3 },
  PAID: { label: "Paid", color: "bg-emerald-50 text-emerald-700", step: -1 },
  FAILED: { label: "Order failed", color: "bg-red-50 text-red-700", step: -1 },
  UNKNOWN: { label: "Status unavailable", color: "bg-stone-100 text-stone-600", step: -1 },
};

export default function StatusOrder() {
  const orders = useOrderStatus((state) => state.orders);

  return (
    <Dialog>
      <DialogTrigger
        render={
          <button
            type="button"
            aria-label="Track your orders"
            className="flex items-center justify-center gap-2 rounded-full border border-[#ddcfc4] bg-white px-3 text-md font-semibold transition active:scale-95 active:border-[#e85d2a] active:text-[#c94e20] sm:px-4"
          >
            <span className="hidden p-4 text-xl md:flex">Track Order</span>
            <ReceiptText aria-hidden="true" className="h-12 w-7" />
          </button>
        }
      />

      <DialogContent className="max-h-[85dvh] overflow-y-auto rounded-3xl bg-[#fffaf6] p-5 text-[#241b16] sm:max-w-lg sm:p-6">
        <DialogHeader className="gap-2 pr-8">
          <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#c94e20]">
            Fresh from our kitchen
          </span>
          <DialogTitle className="text-2xl font-semibold tracking-tight">Your orders</DialogTitle>
          <DialogDescription className="text-sm leading-6 text-[#806e62]">
            Follow your order, one delicious step at a time.
          </DialogDescription>
        </DialogHeader>

        {orders.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-[#ddcfc4] bg-white px-5 py-10 text-center">
            <div className="mx-auto mb-4 flex size-12 items-center justify-center rounded-2xl bg-orange-50 text-[#e85d2a]">
              <ReceiptText aria-hidden="true" className="size-6" />
            </div>
            <p className="font-semibold">No orders yet</p>
            <p className="mt-2 text-sm text-[#806e62]">
              Place an order and follow its progress here.
            </p>
          </div>
        ) : (
          <div className="min-w-0 space-y-4">
            {orders.map((order) => {
              const status = statuses[order.status] ?? statuses.UNKNOWN;
              const isTakeaway = order.type === "TAKEAWAY";

              return (
                <article key={order.orderId} className="rounded-2xl border border-[#eadfd4] bg-white p-4 shadow-sm sm:p-5">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <p className="text-xs font-medium text-[#806e62]">Order #{order.orderId}</p>
                      <h3 className="mt-1.5 flex items-center gap-2 text-base font-semibold">
                        {isTakeaway ? (
                          <ShoppingBag aria-hidden="true" className="size-4 text-[#e85d2a]" />
                        ) : (
                          <Utensils aria-hidden="true" className="size-4 text-[#e85d2a]" />
                        )}
                        {isTakeaway ? "Takeaway" : order.tableName || "Table not assigned"}
                      </h3>
                    </div>
                    <span role="status" className={`rounded-full px-3 py-1 text-xs font-semibold ${status.color}`}>
                      {status.label}
                    </span>
                  </div>

                  {status.step >= 0 && (
                    <div
                      aria-label={`Progress for order ${order.orderId}`}
                      className="mt-6"
                      role="group"
                    >
                      <Steps
                        className="order-stepper"
                        current={status.step}
                        items={steps}
                        labelPlacement="vertical"
                        icons={{
                          finish: <Check aria-hidden="true" className="inline-block size-4" />,
                          error: <X aria-hidden="true" className="inline-block size-4" />,
                        }}
                      />
                    </div>
                  )}

                  <p className="mt-5 rounded-xl bg-[#faf8f5] px-3 py-2.5 text-xs leading-5 text-[#806e62]">
                    {order.message || "Your order updates will appear here."}
                  </p>
                </article>
              );
            })}
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
