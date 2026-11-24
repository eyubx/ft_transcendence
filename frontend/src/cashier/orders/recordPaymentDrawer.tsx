import useMarkPaidDineIn from "@/cashier/hooks/useMarkPaidDineIn"
import {
    Drawer, DrawerClose,
    DrawerContent,
    DrawerDescription,
    DrawerFooter,
    DrawerHeader,
    DrawerTitle,
    DrawerTrigger,
} from "@/app/components/ui/drawer";
import { ArrowUpRight, ReceiptText, X } from "lucide-react";
import type { LiveOrder } from "@/cashier/interface/liveOrders";
import type { OrderItem } from "@/cashier/interface/orderItem";
import useMarkPaidTakeaway from "@/cashier/hooks/useMarkPaidTakeaway"
import PrintBill from "../components/printBill";
import { countOrderItems } from "../utils/OrderUtils";
import { cn } from "cn";

type RecordPaymentDrawerProps = {
    orderId: number;
    tableName: string;
    orderType: LiveOrder["orderType"];
    orderStatus: LiveOrder["status"];
    items: OrderItem[];
    paymentSubtotal: number;
    paymentTaxes: number;
};

const formatMoney = (amount: number) => `MAD ${amount.toFixed(2)}`;

export default function RecordPaymentDrawer(props: RecordPaymentDrawerProps) {
    
    const takeawayMutation = useMarkPaidTakeaway();
    const dineInMutation = useMarkPaidDineIn();
    const isTakeaway = props.orderType === "TAKEAWAY";
    const canPay = props.orderStatus === "SERVED" || (isTakeaway && props.orderStatus === "PREPARED");
    const payment = isTakeaway ? takeawayMutation : dineInMutation;
    const triggerClassName = canPay
        ? "bg-[#561B0B] py-4 text-white"
        : "border border-[#C43E18] bg-white py-3 text-[#450C3F]";

    return (
        <Drawer swipeDirection="right">
            <DrawerTrigger
                className={cn("flex w-full cursor-pointer items-center justify-center gap-2 rounded-lg px-3 font-geist text-lg font-medium " , triggerClassName)}
            >
                {canPay ? (
                    <>
                        <ReceiptText aria-hidden="true" />
                        <span>Record payment</span>
                    </>
                ) : (
                    <>
                        <span>View bill</span>
                        <ArrowUpRight aria-hidden="true" className="size-5" />
                    </>
                )}
            </DrawerTrigger>
            <DrawerContent className="w-full! md:w-96! xl:w-[30%]! h-dvh md:h-(--drawer-content-height) bg-white xl:w-[30%]">
                <div className="flex min-h-0 flex-1 flex-col overflow-y-auto md:contents">
                <DrawerHeader className="relative  border-b border-[#E4EAF0] bg-[#561B0B] p-5 pr-14 font-giest flex flex-col justify-center items-center ">
                    <DrawerClose aria-label="Close order bill" className="absolute right-2 top-2 flex size-11 items-center justify-center text-white md:hidden"><X aria-hidden="true" /></DrawerClose>
                    <DrawerTitle className="font-geist text-2xl font-bold text-white">Order #{props.orderId}</DrawerTitle>
                    <DrawerDescription className="font-geist text-base text-[#c4bdb4]">
                        {props.tableName} · {countOrderItems(props.items)} items
                    </DrawerDescription>
                </DrawerHeader>
                <div className="min-h-0 flex-none md:flex-1 overflow-y-auto p-5 font-geist">
                    <h3 className="mb-4 text-base font-semibold text-[#162B3A]">Order details</h3>
                    {props.items.length === 0 ? (
                        <p className="text-[#526D82]">No items in this order.</p>
                    ) : props.items.map((item) => (
                        <div key={item.orderItemId} className="border-b border-[#E4EAF0] py-3">
                            <div className="flex flex-col justify-between gap-1 md:flex-row md:gap-4 font-medium font-giest text-[1.25rem] text-[#162B3A]">
                                <span>{item.quantity}× {item.title}</span>
                                <span className="shrink-0">{formatMoney(item.price * item.quantity)}</span>
                            </div>
                            {item.supplements.map((supplement) => (
                                <div key={supplement.supplementId} className="mt-2 flex flex-col justify-between gap-1 md:flex-row md:gap-4 pl-4 text-[#526D82]">
                                    <span>+ {item.quantity}× {supplement.title}</span>
                                    <span className="shrink-0">{formatMoney(supplement.price * item.quantity)}</span>
                                </div>
                            ))}
                        </div>
                    ))}
                </div>
                <DrawerFooter className="bg-[#F8F4EE] p-5">
                {payment.isError && (
                    <p role="alert" className="font-geist text-base text-amber-800">
                        Failed to process the payment. Please try again.
                    </p>
                )}
                {!canPay && (
                    <p className="font-geist text-sm text-[#526D82]">
                        Mark this order as served before recording its payment.
                    </p>
                )}
                <div className="flex flex-col gap-3 font-space-mono text-[#5A6A76]">    
                  <div className="flex items-center justify-between">
                    <span>Subtotal</span>
                    <span>{props.paymentSubtotal.toFixed(2)} MAD</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>TAV (10%)</span>
                    <span>{props.paymentTaxes.toFixed(2)} MAD</span>
                  </div>
                  <hr className="border-[#16232f21]" />
                  <div className="flex items-center justify-between font-geist text-xl font-bold text-[#16232F]">
                    <span>Total</span>
                    <span>{(props.paymentSubtotal + props.paymentTaxes).toFixed(2)} MAD</span>
                  </div>
                </div>
                <div className="flex flex-col items-stretch gap-2 md:flex-row md:items-center md:gap-1 justify-between w-full ">
                        <PrintBill 
                        name={props.tableName}
                        orderType={props.orderType}
                        orders={[{ orderId: props.orderId, items: props.items }]}
                        paymentSubtotal={props.paymentSubtotal}
                        paymentTaxes={props.paymentTaxes}
                        totalPrice={(props.paymentSubtotal + props.paymentTaxes)}
                        />
                        <button
                            type="button"
                            disabled={!canPay || payment.isPending}
                            onClick={() => {
                                if (canPay) payment.mutate(props.orderId);
                            }}
                            className="w-full cursor-pointer rounded-lg bg-[#B83B17] px-3 py-4 font-geist font-semibold text-white disabled:cursor-not-allowed disabled:opacity-50"
                        >
                            {payment.isPending ? "Recording payment…" : "Mark paid & close"}
                        </button>
                </div>
                </DrawerFooter>
                </div>
            </DrawerContent>
        </Drawer>
    );
}
