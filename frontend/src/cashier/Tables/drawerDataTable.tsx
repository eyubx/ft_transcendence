import {
    Drawer, DrawerClose,
    DrawerContent,
    DrawerDescription,
    DrawerFooter,
    DrawerHeader,
    DrawerTitle,
    DrawerTrigger,
} from "@/app/components/ui/drawer";
import PrintBill from "@/cashier/components/printBill";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/app/components/ui/accordion"
import type {OrdersInfo} from "@/cashier/interface/ordersInfo";
import {BellRing, Check, X} from "lucide-react";
import { useSessionBill } from "@/cashier/hooks/useSessionBill";
import type { OrderItem } from "@/cashier/interface/orderItem";
import { countOrderItems } from "../utils/OrderUtils";
import type {TablesProps} from "@/cashier/type/TablesProps";
import { useState } from "react";
import { formatTimeAgo } from "@/cashier/utils/timeAgo";
import useTablesAttention from "../hooks/useTablesAttention";
import { useMakeTablePaid } from "../hooks/useMakeTablePaid";

export function OrderDetails(orderItem: OrderItem) {
    return (
        <section className="max-md:grid-cols-[2rem_minmax(0,1fr)] max-md:px-4 max-md:gap-y-2 max-md:[&>p]:col-start-2 max-md:[&>p]:text-left grid w-full grid-cols-[2rem_minmax(0,1fr)_auto] items-center gap-x-4 px-6 py-4 sm:px-9">
            <span className="flex size-8 items-center justify-center rounded-lg bg-(--color-background) font-space-mono text-sm font-bold text-[#16232F]">
                {orderItem.quantity}x
            </span>
            <div className="flex min-w-0 flex-col items-start gap-1">
                <p className="w-full wrap-break-word font-geist text-base leading-5 font-semibold text-[#16232F]">
                    {orderItem.title}
                </p>
                <p className="font-space-mono text-xs leading-4 font-normal text-[#5A6A76]">
                   {orderItem.price.toFixed(2)} MAD each
                </p>
                {orderItem.supplements.map((supplement, index) => (
                    <p key={`${supplement.supplementId}-${index}`} className="font-space-mono text-xs leading-4 text-[#5A6A76]">
                        + {supplement.title} · {supplement.price.toFixed(2)} MAD each
                    </p>
                ))}
            </div>
            <p className="text-right font-space-mono text-base leading-5 font-bold whitespace-nowrap text-[#16232F]">
                {((orderItem.price + orderItem.supplementationPrice) * orderItem.quantity).toFixed(2)} MAD
            </p>
        </section>
        
    )
}


 function DrawerDataTable({orders}: {orders: OrdersInfo[]}) {
  return (
    <Accordion multiple className="max-md:flex-none min-h-0 w-full max-w-none flex-1 overflow-y-auto overscroll-contain">
      {orders.map((order) => (
        <AccordionItem key={order.orderId} value={order.orderId} className="shrink-0">
          <AccordionTrigger >
                <div className="cursor-pointer m-2 flex w-full flex-row items-center justify-between gap-2 text-[#5A6A76]">
                  <p className="font-space-mono text-lg font-bold">ORDER #{order.orderId}</p>
                    <span className="font-space-mono text-base font-bold">
                    {countOrderItems(order.items)}-ITEMS
                    </span>
                </div>
           </AccordionTrigger>
          <AccordionContent className="[&_p:not(:last-child)]:mb-0">
            {order.items.map((item) => (
                <OrderDetails key={item.orderItemId} {...item} />))}
          </AccordionContent>   
            
        </AccordionItem>
        
        ))}
    </Accordion>
    
  ); 
}

export default function DrawerTableBoxOrder(props : TablesProps)
{
  
  const [isOpen, setIsOpen] = useState(false);
  const query = useSessionBill(props.table.id ,   isOpen && props.table.status);
  const sessionBill = props.table.status ? query.data : undefined;
  const unpaidOrders = sessionBill?.orders.filter(
    ({ status }) => status !== "PAID" && status !== "FAILED" && status !== "UNKNOWN",
  ) ?? [];
  const total = (sessionBill?.paymentSubtotal ?? 0) + (sessionBill?.paymentTaxes ?? 0);
  const attationMutation = useTablesAttention();
  const tablePaidMutation = useMakeTablePaid(props.table.id);
  const canUseBill = sessionBill !== undefined
    && sessionBill.sessionId > 0
    && unpaidOrders.length > 0
    && !query.isFetching
    && !query.isError
    && !tablePaidMutation.isPending;
  return (
        <Drawer open={isOpen} onOpenChange={(Open) => setIsOpen(Open)} swipeDirection="right" key={props.table.id}>
            <DrawerTrigger 
            disabled={!props.table.status}
            aria-label={`View bill for ${props.table.name}`} className="w-full">
              {props.children}
            </DrawerTrigger>
            <DrawerContent className="max-md:w-full! max-md:h-dvh max-md:[&>[data-slot=drawer-content]]:overflow-y-auto max-md:[&>[data-slot=drawer-content]>div]:shrink-0 flex h-full max-h-dvh flex-col items-stretch overflow-hidden bg-white xl:w-[30%]">
              <DrawerHeader className="m-0 flex flex-col items-stretch gap-0 bg-[#561B0B] px-6 py-7 text-left sm:px-10">
                <DrawerTitle className="flex flex-col gap-5">
                  <div className="flex w-full items-start justify-between gap-4">
                    <div className="flex flex-wrap items-center gap-3">
                      <h3 className="font-geist text-2xl font-extrabold tracking-tight text-white">
                        {sessionBill?.restaurantTableInfo.name}
                      </h3>
                      <span className="rounded-full bg-[#F04B41] px-3 py-1.5 font-geist text-xs font-bold leading-none text-white">
                        {sessionBill?.restaurantTableInfo.needAttention
                          ? "NEEDS ATTENTION"
                          : sessionBill?.restaurantTableInfo.status
                            ? "OCCUPIED"
                            : "AVAILABLE"}
                      </span>
                    </div>
                    <DrawerClose
                      aria-label="Close table details"
                      className="flex size-8 shrink-0 cursor-pointer items-center justify-center text-[#C4CBD0] transition-colors hover:text-white"
                    >
                      <X strokeWidth={2.5} className="size-6" />
                    </DrawerClose>
                  </div>
                  <hr className="w-full border-[#34434E]" />
                  <div className="max-md:grid-cols-2 grid grid-cols-3 gap-3 pt-1">
                    <div className="flex flex-col gap-2">
                      <span className="font-space-mono text-xs font-normal tracking-wide text-[#8D979F]">
                        ORDERS
                      </span>
                      <p className="font-geist text-lg font-bold text-white">
                        {sessionBill?.orders.length ?? 0}
                      </p>
                    </div>
                    <div className="flex flex-col gap-2">
                      <span className="font-space-mono text-xs font-normal tracking-wide text-[#8D979F]">
                        SEATED
                      </span>
                      <p className="font-geist text-lg font-bold text-white">
                        {formatTimeAgo(sessionBill?.startedAt ?? "")}
                      </p>
                    </div>
                    <div className="max-md:col-span-2 flex min-w-0 flex-col gap-2 border border-[#1688D3] px-4 py-1">
                      <span className="font-space-mono text-xs font-normal tracking-wide text-[#8D979F]">
                        WAITER
                      </span>
                      <p className="truncate font-geist text-lg font-bold text-white">
                        {sessionBill?.waiterName ?? "--"}
                      </p>
                    </div>
                  </div>
                </DrawerTitle>
              </DrawerHeader>
                {sessionBill?.restaurantTableInfo.needAttention && sessionBill?.restaurantTableInfo.status ? (
                  <div className="flex min-h-24 w-full shrink-0 flex-wrap items-center justify-between gap-4 border-b border-[#F2D1BE] bg-[#FDF4EC] px-6 py-3 font-geist text-[#B45324]">
                    <div className="flex min-w-0 flex-1 items-center gap-4">
                      <BellRing className="size-5 shrink-0" strokeWidth={1.75} />
                      <div className="flex flex-col gap-1 text-left">
                        <p className="text-lg leading-6 font-semibold">
                          Waiter requested
                        </p>
                        <DrawerDescription className="text-base leading-6 text-[#B45324]">
                          This table needs your attention.
                        </DrawerDescription>
                      </div>
                    </div>
                    <button
                      type="button"
                      className="cursor-pointer inline-flex shrink-0 items-center justify-center gap-3 rounded-xl border border-[#F2D1BE] bg-white px-5 py-5 text-base leading-6 font-semibold transition-colors hover:bg-[#FFF9F5] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B45324]"
                      onClick={() => attationMutation.mutate(sessionBill.restaurantTableInfo.id)}
                    >
                      <Check className="size-3" strokeWidth={1.75} aria-hidden="true" />
                      Acknowledge
                    </button>
                    {attationMutation.isError ? (
                      <p className="basis-full text-sm font-medium text-red-600" role="alert">
                        Failed to acknowledge the request. Please try again.
                      </p>
                    ) : null}
                  </div>
                ) : null}
              {props.table.status && query.isError ? (
                <p role="alert" className="px-6 py-4 text-red-700">Could not load the table bill.</p>
              ) : props.table.status && query.isFetching ? (
                <p role="status" className="px-6 py-4">Loading bill...</p>
              ) : null}
              <DrawerDataTable orders={sessionBill?.orders ?? []} />
              <DrawerFooter className="gap-4 p-4 pt-0 bg-[#F8F4EE]">
              <h2 className="font-geist text-amber-800 text-base "> 
                {tablePaidMutation.isError ? "Failed to process the payment. Please try again" : ""}
                </h2>
                <hr className="border-[#16232f21]" />
                <div className="flex flex-col gap-3 font-space-mono text-[#5A6A76]">
                  <div className="flex items-center justify-between">
                    <span>Subtotal</span>
                    <span>{sessionBill?.paymentSubtotal.toFixed(2) ?? "0.00"} MAD</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>VAT (10%)</span>
                    <span>{sessionBill?.paymentTaxes.toFixed(2) ?? "0.00"} MAD</span>
                  </div>
                  <hr className="border-[#16232f21]" />
                  <div className="flex items-center justify-between font-geist text-xl font-bold text-[#16232F]">
                    <span>Total</span>
                    <span>{total.toFixed(2)} MAD</span>
                  </div>
                </div>
                    <div className="max-md:flex-col max-md:items-stretch max-md:gap-2 flex flex-row gap-1 items-center justify-between w-full ">
                        <PrintBill
                          name={props.table.name}
                          orderType="DINE_IN"
                          orders={unpaidOrders}
                          paymentSubtotal={sessionBill?.paymentSubtotal ?? 0}
                          paymentTaxes={sessionBill?.paymentTaxes ?? 0}
                          totalPrice={total}
                          disabled={!canUseBill}
                        />
                        <button
                          type="button"
                          disabled={!canUseBill}
                          onClick={() => {
                            if (!canUseBill) return;
                            tablePaidMutation.mutate(sessionBill.sessionId, {
                              onSuccess: () => setIsOpen(false),
                            });
                          }}
                          className="w-full cursor-pointer rounded-lg bg-[#B83B17] px-3 py-4 font-geist font-semibold text-white disabled:cursor-not-allowed disabled:opacity-50"
                        >
                            Mark paid & close
                        </button>
                    </div>
              </DrawerFooter>
            </DrawerContent>
        </Drawer>
        
    )
}
