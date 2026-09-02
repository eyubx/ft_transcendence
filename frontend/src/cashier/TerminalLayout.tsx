import { Outlet } from "react-router";

import HeaderLayout from "@/cashier/components/Header";
export default function TerminalLayout() {
  return (
    <div className="flex flex-col w-screen h-screen bg-[#F4EDE3] overflow-hidden">
      
      <div className="flex flex-row w-full">
        <div className="hidden md:block shrink-0 bg-[#16232F] xl:w-[5vw] lg:w-[7vw] md:w-[8vw] xl:h-[6vh] lg:h-[5vh] md:h-[5vh] rounded-tr-lg overflow-hidden ">
             <img src="/images/images-Cashier/logoPOS.svg" alt="Ordex POS" className="w-full h-full object-contain p-1 " />
        </div>
        <header className="bg-[#F4EDE3] border-b flex-1">
          <HeaderLayout />
          
        </header>
      </div>

      {/* BOTTOM ROW */}
      <div className="flex flex-row w-full flex-1">
        {/* Added shrink-0 and h-full */}
        <nav className="hidden md:block rounded-br-lg shrink-0 bg-amber-200  xl:w-[5vw] lg:w-[7vw] md:w-[8vw] h-full">
          Navigation
        </nav>
        <main className="flex-1 bg-[#F4EDE3]  overflow-y-auto">
          <Outlet />
        </main>
      </div>

    </div>
  );
}