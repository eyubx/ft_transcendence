import { Outlet } from "react-router";
import ButtonDashboard  from "@/cashier/components/buttonDashboard";
import HeaderLayout from "@/cashier/components/Header";
import { ButtonExit } from "./components/buttonDashboard";
import useSseCashier from "./hooks/useSseCashier";
import { useRestaurentTables } from "./hooks/useRestaurentTables";
import { useControleTable } from "./hooks/useControleTable";

export default function TerminalLayout() {
  useSseCashier();
  const query = useRestaurentTables();
  const setDialogData = useControleTable((status) => status.setNeedAttentionTables);

  if (query.isSuccess && query.data) {
        setDialogData(query.data?.tables.filter((table) => table.needAttention) ?? []);
  }

  const dialogData = useControleTable((status) => status.attentionTables);
  return (
    
    <>
      {dialogData?.length === 0 ? null : 
        
      }
      <div className="flex min-h-screen w-full items-center justify-center bg-[#F4EDE3] px-6 text-center md:hidden">
        <div className="max-w-md">
          <h1 className="font-geist text-2xl font-bold text-[#16232F]">Desktop Only</h1>
          <p className="mt-3 font-geist text-base leading-relaxed text-[#64748B]">
            Please access the POS system from a desktop, laptop, or tablet device.
          </p>
        </div>
      </div>

      <div className="hidden h-screen min-w-3xl w-full flex-col overflow-hidden bg-[#F4EDE3] md:flex">
        <div className="flex w-full flex-row">
          <div className="flex h-auto w-28  shrink-0 items-center justify-center overflow-hidden rounded-tr-lg bg-black ">
            <img src="/images/images-Cashier/logoPOS.svg" alt="Ordex POS" className="h-full w-full object-contain p-2" />
          </div>
          <header className="min-w-0 flex-1 border-b border-[#D8C9BC] bg-[#F4EDE3]">
          <HeaderLayout /> 
          </header>
        </div>

        <div className="flex min-h-0 w-full flex-1 flex-row">
          <nav className="order-1 flex h-full w-28  shrink-0 flex-col items-center justify-between overflow-y-auto overflow-x-hidden rounded-br-lg bg-black ">
          <ButtonDashboard />
          <ButtonExit />
          </nav>
          <main className="order-2 min-h-0 min-w-0 flex-1  *:overflow-y-auto overflow-x-hidden ">
          <Outlet />
          </main>
        </div>
      </div>
    </>
  );
}