import {ChaierName , ButtonsHeader  }from "@/cashier/components/cashierData"



export default function HeaderLayout() {
  return (
    <div className="max-md:flex-col max-md:items-stretch max-md:gap-2 max-md:p-3 flex w-full flex-nowrap items-center justify-between gap-4 p-4 lg:px-6 lg:py-3">
      {/* load name of cahier man*/ }
      <div className="min-w-0 flex-1 items-center font-mono font-medium text-white ">
        <ChaierName/>
      </div>


      {/* profile picture  and lock Button  and notifications & refrech*/}
      <div className="max-md:w-full max-md:justify-between max-md:gap-2 max-md:px-0 flex w-auto min-w-0 items-center justify-end gap-3 rounded-lg bg-[#F4EDE3] px-2">
        <ButtonsHeader/>
      </div>
    </div>
  );
};

