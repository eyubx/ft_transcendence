import { useState, useEffect } from "react";

import {
  Dialog,
  DialogContent,

  DialogTrigger,
} from "@/app/components/ui/dialog";
import NotificationBox from "@/cashier/components/notificationBox";
import { useControleTable } from "@/cashier/store/useControleTable";
import { Bell, RefreshCw, UserLock, ArrowLeftRight, CircleUserRound } from "lucide-react";
import { useAuthStore } from "@/accounts/authStore";
import { useNavigate } from "react-router";

const handleRefresh = () => {
  window.location.reload();
};

export function ButtonsHeader() {

  const navigate = useNavigate();
  const { lock } = useAuthStore.getState();
  const isDialogOpen = useControleTable((state) => state.isDialogOpen);
  const setDialogOpen = useControleTable((state) => state.setDialogOpen);

  return (
    <>
      <button
        onClick={handleRefresh}
        type="button"
        aria-label="Refresh terminal"
        title="Refresh terminal"
        className="max-md:size-11 flex size-12 shrink-0 items-center justify-center rounded-full border border-[#561B0B] bg-transparent transition-colors active:bg-[#c43d18c0] lg:size-14"
      >
        <RefreshCw strokeWidth={2} />
      </button>

      <Dialog open={isDialogOpen} onOpenChange={setDialogOpen}>
        <DialogTrigger
          aria-label="Notifications"
          title="Notifications"
          className="max-md:size-11 flex size-12 shrink-0 items-center justify-center rounded-full border border-[#1A1A1A] bg-transparent transition-colors active:bg-[#c43d18c0] lg:size-14"
        >
          <Bell strokeWidth={2} />
        </DialogTrigger>
        <DialogContent
          showCloseButton={false}
          className="max-md:max-w-[calc(100vw-1rem)] max-h-[calc(100dvh-2rem)] w-181.5 max-w-[calc(100%-2rem)] gap-0 overflow-y-auto rounded-[20px] border border-[#d8e2ea] bg-white p-0 shadow-none ring-0 sm:max-w-181.5"
        >
          <NotificationBox />
        </DialogContent>
      </Dialog>


      <span
        aria-hidden="true"
        className="max-md:hidden mx-1 h-11 shrink-0 border-l border-[#6F625C]"
      />

      <button
        type="button"
        className="max-md:size-11 flex size-12 shrink-0 items-center justify-center rounded-full border border-[#561B0B] bg-transparent transition-colors active:bg-[#c43d18c0] lg:size-14"
        aria-label="Switch account"
        title="Switch account"
        onClick={() => {
          navigate("/accounts/switch");
        }}
      >
        <ArrowLeftRight  strokeWidth={2} />
      </button>
        <button
        onClick={() => {
          navigate("/profile");
        }}
        type="button"
        className="max-md:size-11 flex size-12 shrink-0 items-center justify-center rounded-full border border-[#561B0B] bg-transparent transition-colors active:bg-[#c43d18c0] lg:size-14"
        aria-label="Open profile"
        title="Open profile"
      >
        <CircleUserRound  strokeWidth={2} />
      </button>

      <button
        type="button"
        onClick={() => {
          lock();
          navigate("/accounts/switch");
        }}
        aria-label="Lock terminal"
        className="max-md:size-11 max-md:justify-center max-md:px-0 flex h-12 shrink-0 items-center gap-1 rounded-lg border border-[#561B0B] bg-transparent px-4 font-geist text-sm font-semibold tracking-wide text-[#561B0B] transition-colors active:bg-[#c43d18c0] lg:px-5"
      >
        <UserLock className="size-5" strokeWidth="2.5"/>
        <span className="max-md:sr-only font-geist text-sm font-bold">
          Lock Terminal
        </span>
      </button>
    </>
  );
}


export function Clock() {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const interval = setInterval(() => {
      setTime(new Date());
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="text-lg font- text-[#561B0B] ">
      {time.toLocaleTimeString("en-GB")}
    </div>
  );
}


export function ChaierName() {

  const user = useAuthStore(state => state.user);
  return (
    <>
      <div className="flex min-w-0 flex-wrap  items-center gap-x-3 gap-y-1">
        <div className="flex min-w-0 items-center  gap-1">
          <div className="size-2 shrink-0 rounded-full border-2 border-[#f54d1e4c] bg-[#f54d1e4c] "></div>
          <h2 className="wrap-break-word font-geist text-[1.2375rem] font-semibold tracking-wide text-[#561B0B] lg:text-[1.375rem]">
            <Clock />
          </h2>
        </div>
        <div className="h-5 border-l-2 border-[#A58477]"></div>
        <h2 className="max-md:text-sm max-md:wrap-anywhere wrap-break-word font-momo text-[1.2375rem] font-semibold uppercase  tracking-wide text-[#561B0B] lg:text-[1.375rem]">
          {user?.firstName} {user?.lastName}
        </h2>
      </div>
    </>
  );
}
