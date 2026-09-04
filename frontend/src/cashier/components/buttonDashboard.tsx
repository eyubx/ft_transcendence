export default function ButtonDashboard() {
  return (
    <div className="grid w-full grid-cols-3 gap-1 p-1 sm:gap-2 sm:p-2 md:grid-cols-1 md:p-0 md:mt-60">
        <div className="flex min-h-20 w-full flex-col items-center justify-center bg-[#7ad21d] px-2 py-3 sm:min-h-24 md:min-h-28 md:px-1 lg:min-h-32">
            <img src="/images/icons-cashier/orders.svg" alt="Orders" className="mb-1 h-auto w-5 max-w-full sm:w-6" />
          <p className="break-words text-center font-geist text-xs font-bold text-white sm:text-sm lg:text-base">Orders</p>
        </div>
        <div className="flex min-h-20 w-full flex-col items-center justify-center bg-[rgb(68,171,87)] px-2 py-3 sm:min-h-24 md:min-h-28 md:px-1 lg:min-h-32">
            <img src="/images/icons-cashier/tables.svg" alt="Tables" className="mb-1 h-auto w-5 max-w-full sm:w-6" />
          <p className="break-words text-center font-geist text-xs font-bold text-white sm:text-sm lg:text-base">Tables</p>
        </div>
        <div className="flex min-h-20 w-full flex-col items-center justify-center bg-[#4bd136] px-2 py-3 sm:min-h-24 md:min-h-28 md:px-1 lg:min-h-32">
          <img src="/images/icons-cashier/reports.svg" alt="Reports" className="mb-1 h-auto w-5 max-w-full sm:w-6" />
          <p className="break-words text-center font-geist text-xs font-bold text-white sm:text-sm lg:text-base">Reports</p>
        </div>
    </div>
  );
}
