import { Outlet } from "react-router";
import ButtonDashboard from "@/cashier/components/buttonDashboard";
import HeaderLayout from "@/cashier/components/Header";
export default function TerminalLayout() {
  return (
    <div className="hidden md:flex flex-col w-screen h-screen bg-[#F4EDE3] overflow-hidden">
      
      <div className="flex flex-row w-full ">
        <div className="hidden md:block shrink-0 bg-[#16232F] xl:w-[7vw] lg:w-[9vw] md:w-[9vw] rounded-tr-lg overflow-hidden ">
             <img src="/images/images-Cashier/logoPOS.svg" alt="Ordex POS" className="w-full h-full object-contain p-2" />
        </div>
        <header className="bg-[#F4EDE3] border-b  flex-1"> 
          
          <HeaderLayout />
        </header>
        
      </div>

      <div className="flex flex-row w-full flex-1">
        <nav className="hidden md:flex rounded-br-lg shrink-0 bg-[#16232F]  xl:w-[7vw] lg:w-[9vw] md:w-[9vw] h-full  flex-col items-center justify-center   overflow-y-auto">
          
          <ButtonDashboard/>
          
          
        </nav>
        <main className="flex-1 bg-[#F4EDE3]  overflow-y-auto">
          <Outlet />
        </main>
      </div>

    </div>
  );
}