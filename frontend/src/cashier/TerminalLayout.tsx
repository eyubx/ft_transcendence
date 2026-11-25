import { useEffect, useRef } from "react";
import { Outlet } from "react-router";
import ButtonDashboard from "@/cashier/components/buttonDashboard";
import HeaderLayout from "@/cashier/components/Header";
import { ButtonExit } from "./components/buttonDashboard";
import useSseCashier from "./hooks/useSseCashier";
import { useRestaurentTables } from "./hooks/useRestaurentTables";
import { useControleTable } from "./store/useControleTable";
import { ToastContainer, toast } from "react-toastify";
import { useToastNotification } from "./store/useToastNotification";
import ToasetNotification from "./components/toasetNotification";
import { useAuthStore } from "@/accounts/authStore";

const TOAST_CONTAINER_ID = "cashier-orders";
export default function TerminalLayout() {
  useSseCashier();

  const { data } = useRestaurentTables();
  const setNeedAttentionTables = useControleTable((state) => state.setNeedAttentionTables);

  useEffect(() => {
    if (data) {
      setNeedAttentionTables(data.tables.filter((table) => table.needAttention));
    }
  }, [data, setNeedAttentionTables]);

  const visibleToasts = useToastNotification((state) => state.visibleToasts);
  const removeToast = useToastNotification((state) => state.removeToast);
  const clearToasts = useToastNotification((state) => state.clearToasts);
  const cashierId = useAuthStore((state) => state.user?.id);
  const displayedToastIds = useRef(new Set<string>());

  useEffect(() => () => {
    clearToasts();
    toast.clearWaitingQueue({ containerId: TOAST_CONTAINER_ID });
    toast.dismiss({ containerId: TOAST_CONTAINER_ID });
    displayedToastIds.current.clear();
  }, [cashierId, clearToasts]);

  useEffect(() => {
    if (useToastNotification.getState().visibleToasts !== visibleToasts)
      return;

    const currentIds = new Set(visibleToasts.map((notification) => notification.toastId));
    for (const id of displayedToastIds.current) {
      if (!currentIds.has(id))
        displayedToastIds.current.delete(id);
    }

    visibleToasts.forEach((notification) => {
      if (displayedToastIds.current.has(notification.toastId)) return;
      displayedToastIds.current.add(notification.toastId);

      toast(<ToasetNotification {...notification} />, {
        containerId: TOAST_CONTAINER_ID,
        toastId: notification.toastId,
        onClose: () => removeToast(notification.toastId),
      });
    });
  }, [visibleToasts, removeToast]);

  return (
    <>

      <div className="flex h-dvh min-w-0 w-full flex-col overflow-hidden md:h-screen md:min-w-3xl">
        <div className="flex w-full flex-row">
          <div className="hidden h-auto w-30 md:flex  shrink-0 items-center justify-center overflow-hidden bg-black px-2">
            <div
              className="text-[2rem] font-bold leading-5 tracking-tight text-stock-fg pt-5"
            >
              Orde<span className="font-extralight text-stock-fg">x</span>{" "}
              <span className="text-sm tracking-tight font-light text-stock-accent">
                Cashier
              </span>
            </div>
          </div>
          <header className="min-w-0 flex-1 border-b border-[#D8C9BC] bg-[#F4EDE3]">
            <HeaderLayout />
          </header>
        </div>

        <div className="flex min-h-0 w-full flex-1 flex-row">
          <nav aria-label="Cashier navigation" className="order-1 hidden md:flex h-full w-30  shrink-0 flex-col items-center justify-between overflow-y-auto overflow-x-hidden bg-black ">
            <ButtonDashboard />
            <ButtonExit />
          </nav>
          <main id="cashier-content" className="overflow-y-auto md:overflow-y-visible order-2 min-h-0 min-w-0 flex-1   overflow-x-hidden  bg-[#F4EDE3] ">
            <div className="min-h-full overflow-y-visible md:h-full md:overflow-y-auto">
              <Outlet />
            </div>
          </main>
        </div>

        <nav aria-label="Mobile Cashier navigation" className="grid shrink-0 grid-cols-4 border-t border-[#D8C9BC] bg-black px-2 pt-1 pb-[max(0.25rem,env(safe-area-inset-bottom))] md:hidden">
          <ButtonDashboard mobile />
          <ButtonExit mobile />
        </nav>
      </div>
      <ToastContainer
        className="bottom-20! md:bottom-4!"
        containerId={TOAST_CONTAINER_ID}
        position="bottom-center"
        autoClose={2000}
        limit={5}
        newestOnTop
        hideProgressBar
        toastStyle={{
          background: "#1F2937",
          borderRadius: "10px",
        }}
      />
    </>
  );
}
