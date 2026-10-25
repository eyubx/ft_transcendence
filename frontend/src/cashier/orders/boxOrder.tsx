import { Utensils, ClipboardClock } from "lucide-react";

type OrderItem = {
    quantity: number;
    title: string;
};

type BoxOrderProps = {
    orderId?: number;
    tableName?: string;
    elapsedTime?: string;
    itemCount?: number;
    items?: OrderItem[];
    totalPrice?: number;
};

const defaultItems: OrderItem[] = [
    { quantity: 2, title: "Chicken tagine" },
    { quantity: 2, title: "Fresh orange juice" },
];

export default function BoxOrder({
    orderId = 4088,
    tableName = "T-01",
    elapsedTime = "3 min",
    itemCount = 4,
    items = defaultItems,
    totalPrice = 250,
}: BoxOrderProps) {
    return (
    <article className="flex w-full flex-col gap-4 rounded-3xl border border-[#E4EAF0] bg-white p-4 ">
        <div className="flex items-start justify-between ">
            <div className="flex items-center gap-2.5 rounded-[0.9rem] bg-[#EEF3F7] px-3 py-2.5 text-[#46657E]">
                <Utensils className="h-6 w-6 shrink-0" strokeWidth={2.2} />
                <span className="font-geist text-[1.15rem] font-semibold">
                    {tableName}
                </span>
            </div>
            <div className="flex items-center gap-1.5 pt-2 text-[#526D82]">
                <ClipboardClock className="h-6 w-6 shrink-0" strokeWidth={2} />
                <span className="font-geist text-[1.15rem] font-normal">
                    {elapsedTime}
                </span>
            </div>
        </div>

        <div className="flex items-center justify-between gap-3">
            <h3 className="font-geist text-[2.5rem] font-bold tracking-tight text-[#162B3A]">
                #{orderId}
            </h3>
            <span className="font-geist text-[1.15rem] font-normal text-[#526D82]">
                {itemCount} items
            </span>
        </div>

        <div className="flex flex-col gap-4">
            {items.map((item) => (
                <div
                    key={`${item.quantity}-${item.title}`}
                    className="flex items-center gap-3.5 font-geist text-[1.15rem] text-[#29465C]"
                >
                    <span className="w-11 shrink-0 text-[#526D82]">
                        {item.quantity}×
                    </span>
                    <span>{item.title}</span>
                </div>
            ))}
        </div>

        <div className="flex items-center justify-between gap-3.5 border-t-2 border-dashed border-[#E1E8EE] pt-4">
            <span className="font-geist text-[1.15rem] font-normal text-[#526D82]">
                Total
            </span>
            <span className="font-geist text-[1.6rem] font-bold text-[#1C405A]">
                MAD {totalPrice.toFixed(2)}
            </span>
        </div>
    </article>
    );
}