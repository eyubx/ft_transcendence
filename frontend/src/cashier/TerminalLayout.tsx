import { Outlet } from "react-router";
import ButtonDashboard  from "@/cashier/components/buttonDashboard";
import HeaderLayout from "@/cashier/components/Header";
import { ButtonExit } from "./components/buttonDashboard";


export default function TerminalLayout() {
  return (
    
    <div className="flex h-screen w-full flex-col overflow-hidden bg-[#F4EDE3]">
      <div className="flex w-full flex-col md:flex-row">
        <div className="flex h-16 w-full shrink-0 items-center justify-center overflow-hidden rounded-br-lg bg-[#16232F] sm:h-20 md:h-auto md:w-16 md:rounded-tr-lg md:rounded-br-none lg:w-24 xl:w-28 2xl:w-30">
          <img src="/images/images-Cashier/logoPOS.svg" alt="Ordex POS" className="h-full w-full max-w-24 object-contain p-2 sm:max-w-28 md:max-w-none" />
        </div>
        <header className="min-w-0 flex-1 border-b border-[#D8C9BC] bg-[#F4EDE3]">
          <HeaderLayout />
        </header>
      </div>

      <div className="flex min-h-0 w-full flex-1 flex-col md:h-[calc(100vh-5rem)] md:flex-row">
        <nav className="order-2 shrink-0 overflow-x-auto bg-[#16232F] md:order-1 md:flex md:h-full md:w-16 md:flex-col md:items-center md:justify-between md:overflow-y-auto md:overflow-x-hidden md:rounded-br-lg lg:w-24 xl:w-28 2xl:w-30">
          <ButtonDashboard />
          <ButtonExit />
        </nav>
        <main className="order-1 min-h-0 min-w-0 flex-1 overflow-y-auto bg-[#F4EDE3] md:order-2">
          <Outlet />
        </main>
      </div>

    </div>
  );
}