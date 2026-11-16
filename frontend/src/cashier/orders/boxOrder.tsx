import { Utensils, ClipboardClock, Check, ArrowUpRight } from "lucide-react";
import type { LiveOrder } from "@/cashier/interface/liveOrders";
import RecordPaymentDrawer from "@/cashier/orders/recordPaymentDrawer";
import { formatTimeAgo } from "../utils/timeAgo";
import { groupItemsByTitle } from "../utils/OrderUtils";
import {useMarkServed} from "@/cashier/hooks/useMarkServed"
import { ReceiptText,} from "lucide-react";
import { Button } from "@/app/components/ui/button";

const viewBillTriggerClass = "flex w-full cursor-pointer items-center justify-center gap-2 rounded-lg border border-[#C43E18] bg-white px-3 py-3 text-[#450C3F]";

function ViewBillLabel() {
    return (
        <Button className={viewBillTriggerClass}>
            <span className="font-geist text-lg font-medium">View bill</span>
            <ArrowUpRight aria-hidden="true" strokeWidth={2} className="mb-1 h-5 w-5" />
        </Button>
    );
}

export default function BoxOrder(order: LiveOrder) {
    const isTakeaway = order.orderType === "TAKEAWAY";
    const locationName = isTakeaway ? "Takeaway" : order.tableName ?? "Unknown";
    const mutation = useMarkServed();
    
    return (
        <article className="flex w-full flex-col gap-3 rounded-lg border border-[#E4EAF0] bg-white p-4 ">
            <div className="flex items-start justify-between ">
                <div className={`flex items-center gap-1 rounded-lg px-2 py-2 ${isTakeaway ? "bg-[#A55704]" : "bg-[#B9D175]"}`} >
                    <Utensils className="h-3 w-3 shrink-0 text-white" strokeWidth={2.2} />
                    <span className="font-geist text-[0.90rem] text-white font-semibold">
                        {locationName}
                    </span>
                </div>
                <div className="flex items-center gap-1 pt-2 text-[#526D82]">
                    <ClipboardClock className="h-3 w-3 shrink-0" strokeWidth={1} />
                    <span className="font-geist text-[0.90rem] font-normal">
                        {formatTimeAgo(order.createAt)}
                    </span>
                </div>
            </div>

            <div className="flex items-center justify-between gap-3">
                <h3 className="font-geist text-[2rem] font-bold tracking-tight text-[#162B3A]">
                    #{order.orderId}
                </h3>
                <span className="font-geist text-base font-normal text-[#526D82]">
                    {order.items.length} items
                </span>
            </div>

            <div className="flex flex-col ">
                {groupItemsByTitle(order.items).map((item) => (
                    <div
                        key={`${item.quantity}-${item.title}`}
                        className="flex items-center  font-geist text-[1.15rem] font-normal text-[#29465C]">
                        <span className="mr-3 shrink-0  text-[#526D82]">
                            {item.quantity}×
                        </span>
                        <span>{item.title}</span>
                    </div>
                ))}
            </div>

            <div className="flex items-center py-1  justify-between gap-3.5 border-t-2 border-dashed border-[#E1E8EE] pt-2">
                <span className="font-geist text-[1.15rem] font-normal text-[#526D82]">
                    Total
                </span>
                <span className="font-geist text-[1.2rem] font-bold text-[#1C405A]">
                    {(order.paymentSubtotal + order.paymentTaxes).toFixed(2)}MAD
                </span>
            </div>
            {order.status === "PREPARED" || (order.status === "SERVED" && isTakeaway) ?
                <div className="flex flex-col justify-center items-center">
                    {isTakeaway ?
                        <RecordPaymentDrawer
                            orderId={order.orderId}
                            tableName={locationName}
                            orderType={order.orderType}
                            items={order.items}
                            children={<>
                                <ReceiptText />
                                <span className="font-geist text-[1.1rem] font-medium">Record payment</span>
                            </>}
                            paymentSubtotal={order.paymentSubtotal}
                            paymentTaxes={order.paymentTaxes}
                        />
                        :
                        <div className="flex w-full flex-col items-center justify-center gap-2" >
                            <button className="flex flex-row gap-2 bg-[#561B0B]  rounded-lg w-full text-white font-giest font-normal text-base px-3 py-4 justify-center items-center cursor-pointer "
                                disabled={mutation.isPending}
                                onClick={() => (
                                    mutation.mutate(order.orderId)
                                )
                                }
                            >
                                <Check />
                                <p className="font-giest font-medium text-base" >Mark as served</p>
                            </button>

                            <RecordPaymentDrawer
                            orderId={order.orderId}
                            tableName={locationName}
                            orderType={order.orderType}
                            items={order.items}
                            paymentSubtotal={order.paymentSubtotal}
                            paymentTaxes={order.paymentTaxes}
                            >
                                <ViewBillLabel />
                            </RecordPaymentDrawer>
                        </div>
                    }
                </div> :
                order.status === "SERVED" ?
                    <>

                        <div className="flex flex-row gap-1 items-center justify-baseline  font-giest font-medium  text-[1rem] text-green-900">
                        
                            <Check className="text-green-900 text-[1rem]" />
                            <p>Served</p>
                        </div>
                        {/* <DrawerTriggerOfOrder/> */}
                          <RecordPaymentDrawer
                            orderId={order.orderId}
                            tableName={locationName}
                            orderType={order.orderType}
                            items={order.items}
                            paymentSubtotal={order.paymentSubtotal}
                            paymentTaxes={order.paymentTaxes}
                            ><ViewBillLabel /></RecordPaymentDrawer>
                    </> : null
            }
        </article>
    );
}
