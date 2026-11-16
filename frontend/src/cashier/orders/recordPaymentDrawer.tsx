import useMarkPaidDineIn from "@/cashier/hooks/useMarkPaidDineIn"
import {
    Drawer,
    DrawerContent,
    DrawerDescription,
    DrawerFooter,
    DrawerHeader,
    DrawerTitle,
    DrawerTrigger,
} from "@/app/components/ui/drawer";
import type { OrderItem } from "@/cashier/interface/orderItem";
import useMarkPaidTakeaway from "@/cashier/hooks/useMarkPaidTakeaway"
import PrintBill from "../components/printBill";
import { groupItemsByTitle } from "../utils/OrderUtils";
import { OrderDetails } from "../Tables/drawerDataTable";

type RecordPaymentDrawerProps = {
    orderId: number;
    tableName: string;
    orderType: "DINE_IN" | "TAKEAWAY";
    items: OrderItem[];
    children?: React.ReactNode;
    paymentSubtotal: number;
    paymentTaxes: number;
    triggerClassName?: string;
};

const formatMoney = (amount: number) => `MAD ${amount.toFixed(2)}`;

export default function RecordPaymentDrawer(props: RecordPaymentDrawerProps) {
    
    const takeawayMutation =  useMarkPaidTakeaway();
    const dineInMutation = useMarkPaidDineIn();
    const groupedItems = groupItemsByTitle(props.items);
    return (
        <Drawer swipeDirection="right">
            <DrawerTrigger className={props.triggerClassName ?? "flex w-full items-center justify-center gap-2 rounded-lg bg-[#561B0B] px-3 py-4 text-white"}>
                {props.children}
            </DrawerTrigger>
            <DrawerContent className="bg-white xl:w-[30%]">
                <DrawerHeader className=" border-b border-[#E4EAF0] bg-[#561B0B] p-5 pr-14 font-giest flex flex-col justify-center items-center ">
                    <DrawerTitle className="font-geist text-2xl font-bold text-white">Order #{props.orderId}</DrawerTitle>
                    <DrawerDescription className="font-geist text-base text-[#c4bdb4]">
                        {props.tableName} · {props.items.length} items
                    </DrawerDescription>
                </DrawerHeader>
                <div className="mt-2">

                {groupedItems.map((orderItem) => (
                    <OrderDetails key={orderItem.title} {...orderItem} />
                ))}
                </div>

                <DrawerFooter className="bg-[#F8F4EE] p-5">
                <h2 className="font-geist text-amber-800 text-base "> {takeawayMutation.isError || dineInMutation.isError ? "Failed to process the payment. Please try again" : ""}</h2>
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
                <div className="flex flex-row gap-1 items-center justify-between w-full ">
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
                        disabled={takeawayMutation.isPending || dineInMutation.isPending}
                        onClick={() => (props.orderType === "TAKEAWAY" ? takeawayMutation.mutate(props.orderId) : dineInMutation.mutate(props.orderId) )}
                        className={`cursor-pointer  rounded-lg bg-[#B83B17] px-3 py-4 font-geist font-semibold text-white w-full ${takeawayMutation.isPending || dineInMutation.isPending ? "opacity-50 cursor-not-allowed" : ""}`}>
                            Mark paid & close 
                        </button>
                </div>
                </DrawerFooter>
            </DrawerContent>
        </Drawer>
    );
}
