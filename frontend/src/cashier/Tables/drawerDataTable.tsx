import OrderDetails from "@/cashier/Tables/orderDetails";

export default function DrawerDataTable() {
  return (
    <div className="flex min-h-0 flex-1 flex-col overflow-hidden">
      <div className="flex w-full flex-row items-center justify-start gap-4">
        <div className="m-5 flex flex-row items-center justify-start gap-2 text-[#5A6A76]">
          <p className="font-space-mono text-xs font-bold">ORDER</p>
          <span className="h-1 w-1 rounded-full border border-[#5A6A76] bg-[#5A6A76]" />
          <span className="font-space-mono text-xs font-bold">4 ITEMS</span>
        </div>
      </div>
      <div className="mb-2 flex w-full flex-1 shrink-0 flex-col gap-6 overflow-y-auto">
        <OrderDetails />
        <OrderDetails />
        <OrderDetails />
        <OrderDetails />
        <OrderDetails />
        <OrderDetails />
        <OrderDetails />
        <OrderDetails />
        <OrderDetails />
        <OrderDetails />
        <OrderDetails />
        <OrderDetails />
      </div>
    </div>
  );
}

