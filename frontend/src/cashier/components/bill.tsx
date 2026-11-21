import { Fragment } from "react";
import type { RestaurantBill } from "@/cashier/interface/restaurantBill";

const formatMoney = (amount: number) => `${amount.toFixed(2)} MAD`;

function OrderDetails({ orders }: { orders: RestaurantBill["orders"] }) {
    return orders.flatMap((order) =>
        order.items.map((item) => (
            <Fragment key={item.orderItemId}>
                <tr className="align-top">
                    <td className="pt-3 pr-1 font-space-mono text-[11px] font-medium">{item.title}</td>
                    <td className="pt-3 text-center font-space-mono text-[11px] text-[#64727d]">{item.quantity}</td>
                    <td className="pt-3 text-right font-space-mono text-[11px] font-medium">
                        {formatMoney(item.price * item.quantity)}
                    </td>
                </tr>
                {item.supplements.map((supplement, index) => (
                    <tr key={`${supplement.supplementId}-${index}`} className="align-top text-[#64727d]">
                        <td className="pl-2 pr-1 font-space-mono text-[10px]">+ {supplement.title}</td>
                        <td className="text-center font-space-mono text-[10px]">{item.quantity}</td>
                        <td className="text-right font-space-mono text-[10px]">{formatMoney(supplement.price * item.quantity)}</td>
                    </tr>
                ))}
            </Fragment>
        )),
    );
}

export default function Bill(props: RestaurantBill) {
    const orderNumbers = props.orders.map(({ orderId }) => `#${orderId}`).join(", ");

    return (
        <div className="receipt w-[80mm] bg-white px-5 py-6 text-[#16232F]">
            <header className="text-center">
                <p className="font-space-mono text-[10px] font-semibold tracking-[0.3em] text-[#64727d]">
                    ORDEX KITCHEN
                </p>
                <h1 className="mt-1 font-geist text-4xl font-bold tracking-tight">ordex</h1>
                <p className="mt-1 font-space-mono text-[10px] font-semibold tracking-[0.18em] text-[#64727d]">
                    RESTAURANT RECEIPT
                </p>
                <div className="my-4 flex items-center gap-3">
                    <span className="h-px flex-1 bg-[#d7dde1]" />
                    <span className="font-space-mono text-[11px] font-semibold">{props.orders.length === 1 ? "ORDER" : "ORDERS"} {orderNumbers}</span>
                    <span className="h-px flex-1 bg-[#d7dde1]" />
                </div>
                <div className="flex justify-between font-space-mono text-[11px] text-[#64727d]">
                    <span>{props.orderType === "DINE_IN" ? props.name : ""}</span>
                    <span>{props.orderType === "DINE_IN" ? "Dine-in" : "Takeaway"}</span>
                </div>
            </header>

            <div className="my-5 border-y border-dashed border-[#b8c2c9] py-3">
                <table className="w-full table-fixed">
                    <colgroup>
                        <col className="w-[58%]" />
                        <col className="w-[17%]" />
                        <col className="w-[25%]" />
                    </colgroup>
                    <thead>
                        <tr className="border-b border-[#e5e9ec]">
                            <th className="pb-2 text-left font-space-mono text-[10px] font-semibold uppercase tracking-wider text-[#64727d]">
                                Item
                            </th>
                            <th className="pb-2 text-center font-space-mono text-[10px] font-semibold uppercase tracking-wider text-[#64727d]">
                                Qty
                            </th>
                            <th className="pb-2 text-right font-space-mono text-[10px] font-semibold uppercase tracking-wider text-[#64727d]">
                                Amount
                            </th>
                        </tr>
                    </thead>
                    <tbody>
                        <OrderDetails orders={props.orders} />
                    </tbody>
                </table>
            </div>

            <div className="space-y-2 font-space-mono text-[11px]">
                <div className="flex justify-between text-[#64727d]">
                    <span>Subtotal</span>
                    <span>{formatMoney(props.paymentSubtotal)}</span>
                </div>
                <div className="flex justify-between text-[#64727d]">
                    <span>VAT (10%)</span>
                    <span>{formatMoney(props.paymentTaxes)}</span>
                </div>
                <div className="mt-3 flex items-end justify-between border-t border-[#16232F] pt-3">
                    <span className="text-sm font-bold uppercase tracking-wider">Total</span>
                    <span className="text-xl font-bold">{formatMoney(props.totalPrice)}</span>
                </div>
            </div>

            <footer className="mt-8 border-t border-dashed border-[#b8c2c9] pt-4 text-center">
                <p className="font-space-mono text-[10px] font-semibold tracking-[0.15em]">
                    THANK YOU FOR YOUR VISIT!
                </p>
            </footer>
        </div>
    );
}
