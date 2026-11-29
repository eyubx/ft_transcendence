import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { ReceiptText } from "lucide-react";
import { useAuthStore } from "@/accounts/authStore";
import { api } from "@/app/lib/http";
import { useOrderStatus } from "../store/useOrderStatus";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/app/components/ui/dialog";
import { Stepper, StepperItem, StepperSeparator, StepperTrigger } from "@/app/components/ui/stepper";
import useOrder from "../store/useOrder";

type TrackedOrderItem = {
  id: number;
  title: string;
  quantity: number;
};

export default function StatusOrder() {
  const [open, setOpen] = useState(false);
  const userId = useAuthStore((state) => state.user?.id);
  const sessionId = useOrderStatus((state) => state.sessionId);
  const orders = useOrderStatus((state) => state.orders);
  const total = useOrder.getState().cartTotal;
  const orderIds = orders.map((order) => order.orderId).sort((a, b) => a - b);
  const { data: itemsByOrder, isPending: itemsPending } = useQuery({
    queryKey: ["tracked-order-items", userId, sessionId, orderIds],
    enabled: open && userId != null && sessionId != null && orders.length > 0,
    queryFn: async ({ signal }) => {
      const response = await api.get<Record<number, TrackedOrderItem[]>>("/menu/orders/items", {
        params: { sessionId },
        signal,
      });
      return response.data;
    },
  });
  const steps = [1, 2, 3];
  const labels = ["Pending", "Preparing", "Prepared"];
  return (
    <Dialog open={open} onOpenChange={setOpen}>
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

      <DialogContent className="flex max-h-[85dvh] flex-col overflow-hidden rounded-3xl bg-[#fffaf6] p-5 text-[#241b16] sm:max-w-lg sm:p-6">
        <DialogHeader className="shrink-0 gap-2 pr-8">
          <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#c94e20]">
            Fresh from our kitchen
          </span>
          <DialogTitle className="text-2xl font-semibold tracking-tight">Your orders</DialogTitle>
          <DialogDescription className="text-sm leading-6 text-[#806e62]">
            Follow your order, one delicious step at a time.
          </DialogDescription>
        </DialogHeader>
        <section
          tabIndex={orders.length > 0 ? 0 : undefined}
          className="min-h-0 overflow-y-auto overscroll-contain"
        >
          <div className="flex flex-col gap-2">
            {orders.length !== 0 ? (
              orders.map((order) => {
                const items = itemsByOrder?.[order.orderId];
                const currentStep =
                  order.status === "IDLE" ? 1 :
                    order.status === "PREPARING" ? 2 :
                      order.status === "PREPARED" ? 3 : 0;
                return (
                  <div key={order.orderId} className="rounded-xl border p-2 flex flex-col gap-2">
                    {items?.length ? (
                      <ul aria-label="Order items" className="space-y-1 px-2 py-1 text-sm font-medium">
                        {items.map((item) => (
                          <li key={item.id} className="flex items-baseline gap-2">
                            <span className="shrink-0 text-[#806e62]">{item.quantity}×</span>
                            <span className="min-w-0 wrap-anywhere">{item.title}</span>
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <p className="px-2 py-1 text-sm text-[#806e62]">
                        {itemsPending ? "Loading items…" : "Item details unavailable"}
                      </p>
                    )}

                    <Stepper value={currentStep}>
                      {steps.map((step) => (
                        <StepperItem className="not-last:flex-1" key={step} step={step}>
                          <StepperTrigger>
                            <span
                              className={`rounded-full px-4 py-2 text-xs font-semibold ${step <= currentStep
                                ? "bg-orange-600 text-white"
                                : "bg-gray-200 text-gray-500"
                                }`}
                            >
                              {labels[step - 1]}
                            </span>
                          </StepperTrigger>

                          {step < steps.length && <StepperSeparator />}
                        </StepperItem>
                      ))}
                    </Stepper>
                  </div>
                );
              })
            ) : (
              <div className="rounded-2xl border border-dashed border-[#ddcfc4] bg-white px-5 py-10 text-center">
                <div className="mx-auto mb-4 flex size-12 items-center justify-center rounded-2xl bg-orange-50 text-[#e85d2a]">
                  <ReceiptText aria-hidden="true" className="size-6" />
                </div>
                <p className="font-semibold">No orders yet</p>
                <p className="mt-2 text-sm text-[#806e62]">
                  Place an order and follow its progress here.
                </p>
              </div>
            )}
          </div>
        </section>
        {orders.length > 0 && (
          <div className="flex shrink-0 justify-between rounded-md border p-2 font-medium">
            <h1>Total</h1>
            <p>{total}MAD</p>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
