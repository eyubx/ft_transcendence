import { ChefHat, CheckCircle2, Clock3, ReceiptText } from "lucide-react";
import { useOrderStatus } from "../store/useOrderStatus";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/app/components/ui/dialog";

const steps = ["IDLE", "PREPARING", "READY"];

export default function StatusOrder() {
  const orders = useOrderStatus((state) => state.orders);

  return (
    <Dialog>
      <DialogTrigger>
        <button
          className="flex items-center justify-center gap-2 rounded-full border border-[#ddcfc4] bg-white px-3 text-md font-semibold transition active:scale-95 active:border-[#e85d2a] active:text-[#c94e20] sm:px-4"
        >
          <span className="hidden p-4 text-xl md:flex">
            Track Order
          </span>
          <ReceiptText className="h-12 w-7" />
        </button>
      </DialogTrigger>

      <DialogContent className="max-h-[85vh] overflow-y-auto sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Order Status</DialogTitle>
          <p className="text-sm text-muted-foreground">
            Track your orders in real time
          </p>
        </DialogHeader>

        {orders.filter((order) => order != null).length === 0 ? (
          <div className="py-10 text-center">
            <Clock3 className="mx-auto mb-3 size-10 text-muted-foreground" />
            <p className="font-medium">No orders yet</p>
            <p className="text-sm text-muted-foreground">
              Your orders will appear here.
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {orders
              .filter((order) => order != null)
              .map((order) => {
                const currentStep = steps.indexOf(order.status);
                const isReady = order.status === "READY";

                return (
                  <div
                    key={order.orderId}
                    className="space-y-4 rounded-xl border p-4"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-sm text-muted-foreground">
                        {order.tableName || "Takeaway"}
                      </span>

                      <span
                        className={`rounded-full px-3 py-1 text-xs font-medium ${isReady
                            ? "bg-green-100 text-green-700"
                            : "bg-orange-100 text-orange-700"
                          }`}
                      >
                        {order.status.replaceAll("_", " ")}
                      </span>
                    </div>

                    <div className="flex items-center gap-3">
                      <div className="rounded-xl bg-orange-50 p-3">
                        {isReady ? (
                          <CheckCircle2 className="size-6 text-green-600" />
                        ) : order.status === "PREPARING" ? (
                          <ChefHat className="size-6 text-orange-500" />
                        ) : (
                          <Clock3 className="size-6 text-orange-500" />
                        )}
                      </div>

                      <div>
                        <p className="text-sm font-semibold">
                          {order.message || "Tracking your order"}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          Updates appear automatically
                        </p>
                      </div>
                    </div>

                    {currentStep >= 0 && (
                      <div className="grid grid-cols-3 gap-2">
                        {steps.map((step, index) => (
                          <div key={step} className="space-y-2">
                            <div
                              className={`h-1.5 rounded-full ${index <= currentStep
                                  ? "bg-teal-600"
                                  : "bg-gray-200"
                                }`}
                            />
                            <p className="text-center text-xs text-muted-foreground">
                              {step === "IDLE" ? "Received" : step}
                            </p>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}