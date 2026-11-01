// import { Clock3 } from "lucide-react";
import {
  Drawer,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/app/components/ui/drawer";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/app/components/ui/accordion"

import { BellRing, Check ,Printer} from "lucide-react";
// import type {ReactNode} from "react"
import {TableBox} from "./tables";
import {handelColor} from "@/cashier/utils/handelColor";
import type {GroupedItem} from "@/cashier/type/GroupedItem";
import { groupItemsByTitle, calculateTotalPrice } from "../utils/OrderUtils";
import type {TablesProps} from "@/cashier/type/TablesProps";

export function OrderDetails(orderItems: GroupedItem ) {
    return (
        <section className="grid w-full grid-cols-[2rem_minmax(0,1fr)_auto] items-center gap-x-4 px-6 py-4 sm:px-9">
            <span className="flex size-8 items-center justify-center rounded-lg bg-(--color-background) font-space-mono text-sm font-bold text-[#16232F]">
                {orderItems.quantity}x
            </span>
            <div className="flex min-w-0 flex-col items-start gap-1">
                <p className="w-full wrap-break-word font-geist text-base leading-5 font-semibold text-[#16232F]">
                    {orderItems.title}
                </p>
                <p className="font-space-mono text-xs leading-4 font-normal text-[#5A6A76]">
                   {orderItems.onePriceItem?.toFixed(2)}MAD each
                </p>
            </div>
            <p className="text-right font-space-mono text-base leading-5 font-bold whitespace-nowrap text-[#16232F]">
                {orderItems.totalPrice?.toFixed(2)} MAD
            </p>
        </section>
        
    )
}
 
 function DrawerDataTable(props :TablesProps) {
  return (

    
    <Accordion multiple className="w-full max-w-none"  defaultValue={props.orders?.map((item) => (item.orderId))}>
      {props.orders?.map((order) => (
        <AccordionItem key={order.orderId} value={order.orderId}>
          <AccordionTrigger >
                <div className="m-2 flex w-full flex-row items-center justify-between gap-2 text-[#5A6A76]">
                  <p className="font-space-mono text-lg font-bold">ORDER #{order.orderId}</p>
                    <span className="font-space-mono text-base font-bold">
                    {order.items.length}-ITEMS
                    </span>
                </div>
           </AccordionTrigger>
          <AccordionContent className="[&_p:not(:last-child)]:mb-0">
            {groupItemsByTitle(order.items).map((item) => (
                <OrderDetails key={item.title} {...item} />))}
          </AccordionContent>   
            
        </AccordionItem>
        
        ))}
    </Accordion>
    
  ); 
}


export default function DrawerTableBoxOrder(props : TablesProps)
{
  const  subtotal = calculateTotalPrice(props.orders ? props.orders : []);
  const  vat = subtotal * 0.1;
  const  total = subtotal + vat;
  return (
        <Drawer swipeDirection="right" key={props.table.id}>
            <DrawerTrigger className="w-full">
              {props.children ? props.children : <TableBox {...props} />}
            </DrawerTrigger>
            <DrawerContent className="flex h-full flex-col items-stretch justify-start gap-4 bg-white xl:w-[30%]">
              <DrawerHeader className="bg-[#561B0B]  flex flex-col items-center justify-center gap-1.5 m-0 p-0 ">
                <DrawerTitle className="flex flex-col items-center justify-start gap-1.5 p-4">
                  <div className="flex flex-row gap-4 items-center justify-start ">
                    <h3 className="text-white font-geist font-extrabold text-3xl">
                      {props.table.name}
                    </h3>
                    <span
                      className={`${handelColor(props.table.status, props.table.needAttention) } font-geist font-semibold text-xs rounded-lg px-2 py-1 border-0`}
                    >
                      {props.table.status ? "Occupied" : "Available"}
                    </span>
                  </div>
                </DrawerTitle>
                {props.table.needAttention && props.table.status ? (
                  <div className="flex min-h-24 w-full flex-wrap items-center justify-between gap-4 border-b border-[#F2D1BE] bg-[#FDF4EC] px-6 py-3 font-geist text-[#B45324]">
                    <div className="flex min-w-0 flex-1 items-center gap-4">
                      <BellRing className="size-5 shrink-0" strokeWidth={1.75} aria-hidden="true" />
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
                      className="inline-flex shrink-0 items-center justify-center gap-3 rounded-xl border border-[#F2D1BE] bg-white px-5 py-5 text-base leading-6 font-semibold transition-colors hover:bg-[#FFF9F5] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B45324]"
                    >
                      <Check className="size-4" strokeWidth={1.75} aria-hidden="true" />
                      Acknowledge
                    </button>
                  </div>
                ) : null}
              </DrawerHeader>
              <DrawerDataTable { ...props } /> 
              <DrawerFooter className="gap-4 p-4 pt-0">
                <hr className="border-[#16232f21]" />
                <div className="flex flex-col gap-3 font-space-mono text-[#5A6A76]">
                  <div className="flex items-center justify-between">
                    <span>Subtotal</span>
                    <span>{subtotal.toFixed(2)} MAD</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>TAV (10%)</span>
                    <span>{vat.toFixed(2)} MAD</span>
                  </div>
                  <hr className="border-[#16232f21]" />
                  <div className="flex items-center justify-between font-geist text-xl font-bold text-[#16232F]">
                    <span>Total</span>
                    <span>{total.toFixed(2)} MAD</span>
                  </div>
                </div>
                    <div className="flex flex-row gap-1 items-center justify-between w-full ">
                        <button type="button" className="flex flex-row gap-2 items-center justify-center rounded-lg border border-[#C43E18] px-4 py-4 w-full ">
                            <Printer className="text-[#450C3F] w-4 h-4" />
                            <p className="font-geist text-sm font-semibold text-[#450C3F]">Print bill</p>
                        </button>
                        <button type="button" className="rounded-lg bg-[#B83B17] px-3 py-4 font-geist font-semibold text-white w-full">
                            Mark paid & close
                        </button>
                    </div>
              </DrawerFooter>
            </DrawerContent>
        </Drawer>
        
    )
}
