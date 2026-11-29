import { ReceiptText } from "lucide-react";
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


export default function StatusOrder() {
  const orders = useOrderStatus((state) => state.orders);
  const total = useOrder.getState().cartTotal;
  const steps = [1, 2, 3]
  const labels = ["Pending", "Preparing", "Prepared"];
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
        <div className="flex flex-col gap-2">
          <DialogHeader className="gap-2 pr-8">
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#c94e20]">
              Fresh from our kitchen
            </span>
            <DialogTitle className="text-2xl font-semibold tracking-tight">Your orders</DialogTitle>
            <DialogDescription className="text-sm leading-6 text-[#806e62]">
              Follow your order, one delicious step at a time.
            </DialogDescription>
          </DialogHeader>
          {orders.length !== 0 ? (


            orders.map((order) => {

              const currentStep =
                order.status === "IDLE" ? 1 :
                  order.status === "PREPARING" ? 2 :
                    order.status === "PREPARED" ? 3 : 0;
              return (
                <div>

                  <div key={order.orderId} className="rounded-xl border p-2 flex flex-col gap-2">

                    <h3 className="">
                      Order #{order.orderId}
                    </h3>

                    <Stepper value={currentStep}>
                      {steps.map((step) => (
                        <StepperItem
                          className="not-last:flex-1"
                          key={step}
                          step={step}
                        >
                          <StepperTrigger >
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
          <div className="flex justify-between border rounded-md mt-2 p-2 font-medium">
            <h1>Total</h1>
            <p>{total}MAD</p>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
