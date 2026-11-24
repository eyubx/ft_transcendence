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
      <div className="flex min-h-screen w-full items-center justify-center bg-[#F4EDE3] px-6 text-center md:hidden">
        <div className="max-w-md">
          <h1 className="font-geist text-2xl font-bold text-[#16232F]">Desktop Only</h1>
          <p className="mt-3 font-geist text-base leading-relaxed text-[#64748B]">
            Please access the POS system from a desktop, laptop, or tablet device.
          </p>
        </div>
      </div>

      <div className="hidden h-screen min-w-3xl w-full flex-col overflow-hidden md:flex">
        <div className="flex w-full flex-row">
          <div className="flex h-auto w-30  shrink-0 items-center justify-center overflow-hidden bg-black px-2">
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
          <nav className="order-1 flex h-full w-30  shrink-0 flex-col items-center justify-between overflow-y-auto overflow-x-hidden bg-black ">
            <ButtonDashboard />
            <ButtonExit />
          </nav>
          <main className="order-2 min-h-0 min-w-0 flex-1  *:overflow-y-auto overflow-x-hidden  bg-[#F4EDE3] ">
            <Outlet />
          </main>
        </div>

      </div>
      <ToastContainer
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
