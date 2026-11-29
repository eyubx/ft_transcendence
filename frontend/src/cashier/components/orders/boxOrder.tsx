import { Utensils, ClipboardClock, Check } from "lucide-react";
import type { LiveOrder } from "@/cashier/interface/liveOrders";
import RecordPaymentDrawer from "@/cashier/components/orders/recordPaymentDrawer";
import { formatTimeAgo } from "@/cashier/utils/timeAgo";
import { countOrderItems } from "@/cashier/utils/OrderUtils";
import {useMarkServed} from "@/cashier/hooks/useMarkServed"

export default function BoxOrder(order: LiveOrder) {
    const isTakeaway = order.orderType === "TAKEAWAY";
    const locationName = isTakeaway ? "Takeaway" : order.tableName ?? "Unknown";
    const mutation = useMarkServed();
    const isPrepared = order.status === "PREPARED";
    const isServed = order.status === "SERVED";
    
    return (
        <article className="flex w-full flex-col gap-3 rounded-md border border-[#E4EAF0] bg-white p-4 ">
            <div className="flex flex-wrap gap-2 md:flex-nowrap md:gap-0 items-start justify-between ">
                <div className={`flex items-center gap-1 rounded-md px-2 py-2 ${isTakeaway ? "bg-[#A55704]" : "bg-[#B9D175]"}`} >
                    <Utensils className="h-3 w-3 shrink-0 text-white" strokeWidth={2.2} />
                    <span className="font-geist text-[0.90rem] text-white uppercase font-semibold">
                        {locationName.slice(0 , 30)}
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
                    {countOrderItems(order.items)} items
                </span>
            </div>

            <div className="flex flex-col ">
                {order.items.map((item) => (
                    <div
                        key={item.orderItemId}
                        className="flex items-center  font-geist text-[1.15rem] font-normal text-[#29465C]">
                        <span className="mr-3 shrink-0  text-[#526D82]">
                            {item.quantity}×
                        </span>
                        <span className="min-w-0 wrap-anywhere md:min-w-auto md:wrap-normal">{item.title}</span>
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
            {!isTakeaway && isPrepared && (
                <button
                    type="button"
                    className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-md bg-[#561B0B] px-3 py-4 text-white"
                    disabled={mutation.isPending}
                    onClick={() => mutation.mutate(order.orderId)}
                >
                    <Check aria-hidden="true" />
                    <span className="font-geist text-base font-medium">Mark as served</span>
                </button>
            )}
            {!isTakeaway && isServed && (
                <div className="flex items-center gap-1 font-geist text-base font-medium text-green-900">
                    <Check aria-hidden="true" />
                    <span>Served</span>
                </div>
            )}
            {(isPrepared || isServed) && (
                <RecordPaymentDrawer
                    orderId={order.orderId}
                    tableName={locationName}
                    orderType={order.orderType}
                    orderStatus={order.status}
                    items={order.items}
                    paymentSubtotal={order.paymentSubtotal}
                    paymentTaxes={order.paymentTaxes}
                />
            )}
        </article>
    );
}
