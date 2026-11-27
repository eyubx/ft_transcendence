import type { OrderStatusAndId } from "../interface/orderStatusAndId";

export default function ToasetNotification(toast: OrderStatusAndId) {
    return (
        <div className="w-full rounded-base bg-[#1F2937] py-3 pr-10 pl-6 font-geist text-white shadow-lg">
            <div className="flex items-start gap-2">
                <span aria-hidden="true" className="mt-2 size-2 shrink-0 rounded-base bg-[#F54E1E]" />
                <h3 className="min-w-0 wrap-break-word text-xl font-semibold">
                    {toast.message} - Order ID: #{toast.orderId}
                </h3>
            </div>
            <p className="mt-2 pl-4 text-base font-light text-gray-300">
                {toast.type === "DINE_IN" ? "DINE-IN" : "TAKEAWAY"}
                {toast.type === "DINE_IN" && toast.tableName ? ` | Table: ${toast.tableName}` : ""}
            </p>
        </div>
    );
}
