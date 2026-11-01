import { ReceiptText,} from "lucide-react";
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

type RecordPaymentDrawerProps = {
    orderId: number;
    tableName: string;
    items: OrderItem[];
    totalPrice: number;
};

const formatMoney = (amount: number) => `MAD ${amount.toFixed(2)}`;

export default function RecordPaymentDrawer({ orderId, tableName, items, totalPrice }: RecordPaymentDrawerProps) {
    return (
        <Drawer swipeDirection="right">
            <DrawerTrigger className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#561B0B] px-3 py-4 text-white">
                <ReceiptText />
                <span className="font-geist text-[1.1rem] font-medium">Record payment</span>
            </DrawerTrigger>
            <DrawerContent className="bg-white xl:w-[30%]">
                <DrawerHeader className="relative border-b border-[#E4EAF0] bg-[#561B0B] p-5 pr-14 font-giest ">
                    <DrawerTitle className="font-geist text-2xl font-bold text-white">Order #{orderId}</DrawerTitle>
                    <DrawerDescription className="font-geist text-base text-[#526D82]">
                        {tableName} · {items.length} items
                    </DrawerDescription>
                </DrawerHeader>
                <div className="min-h-0 flex-1 overflow-y-auto p-5 font-geist">
                    <h3 className="mb-4 text-base font-semibold text-[#162B3A]">Order details</h3>
                    {items.length === 0 ? (
                        <p className="text-[#526D82]">No items in this order.</p>
                    ) : items.map((item) => (
                        <div key={item.orderItemId} className="border-b border-[#E4EAF0] py-3">
                            <div className="flex justify-between gap-4 font-medium font-giest text-[1.25rem] text-[#162B3A]">
                                <span>{item.title}</span>
                                <span className="shrink-0">{formatMoney(item.price)}</span>
                            </div>
                            {item.supplements.map((supplement) => (
                                <div key={supplement.supplementId} className="mt-2 flex justify-between gap-4 pl-4 text-[#526D82]">
                                    <span>+ {supplement.title}</span>
                                    <span className="shrink-0">{formatMoney(supplement.price)}</span>
                                </div>
                            ))}
                        </div>
                    ))}
                </div>
                <DrawerFooter className="border-t border-[#E4EAF0] bg-[#F8F4EE] p-5">
                    <div className="flex justify-between font-geist text-xl font-bold text-[#162B3A]">
                        <span>Total</span>
                        <span>{formatMoney(totalPrice)}</span>
                    </div>
                    <div className="flex flex-row gap-1 items-center justify-between w-full ">
                        <button type="button" className="rounded-lg border border-[#C43E18] px-4 py-4 w-full font-geist font-semibold text-[#450C3F]">
                            Print bill
                        </button>
                        <button type="button" className="rounded-lg bg-[#B83B17] px-3 py-4 font-geist font-semibold text-white w-full">
                            Mark paid & close
                        </button>
                    </div>
                </DrawerFooter>
            </DrawerContent>
        </Drawer>
    );
}
