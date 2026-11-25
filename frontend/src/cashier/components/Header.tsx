import {ChaierName , ButtonsHeader  }from "@/cashier/components/cashierData"



export default function HeaderLayout() {
  return (
    <div className="flex w-full flex-col flex-nowrap items-stretch justify-between gap-2 p-3 md:flex-row md:items-center md:gap-4 md:p-4 lg:px-6 lg:py-3">
      <div className="min-w-0 flex-1 items-center font-mono font-medium text-white ">
        <ChaierName/>
      </div>
      <div className="flex w-full min-w-0 items-center justify-between gap-2 rounded-lg bg-[#F4EDE3] px-0 md:w-auto md:justify-end md:gap-3 md:px-2">
        <ButtonsHeader/>
      </div>
    </div>
  );
};

