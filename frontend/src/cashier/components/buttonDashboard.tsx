export default function ButtonDashboard() {
  return (
    <>
      <div className="grid grid-rows-3 w-full h-[33%]  gap-2">
        <div className=" flex flex-col items-center justify-center bg-[#7ad21d] h-full w-full ">
            <img src="/public/images/icons-cashier/orders.svg" alt="Orders" className="mb-1 w-6 "/>
          <p className="font-geist font-bold text-white text-xl pb-3 ">Orders</p>
        </div>
        <div className="flex flex-col items-center justify-center bg-[rgb(68,171,87)] h-full w-full ">
            <img src="/public/images/icons-cashier/tables.svg" alt="Tables" className="mb-1 w-7 "/>
          <p className="font-geist font-bold text-white text-xl pb-3 ">Tables</p>
        </div>
        <div className="flex flex-col items-center justify-center bg-[#4bd136] h-full w-full">
          <img src="/public/images/icons-cashier/reports.svg" alt="Reports" className="mb-1 w-7 "/>
          <p className="font-geist font-bold text-white text-xl pb-3 ">Reports</p>
        </div>
      </div>
      
    </>
  );
}
