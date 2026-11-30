import { useState } from "react";
import { Outlet } from "react-router";
import useMenu from "../Hooks/useMenu";
import { Dialog, DialogContent, DialogTitle } from "@/app/components/ui/dialog";
import { CircleAlert } from "lucide-react";


export default function MenuLayout() {
  const [failedOrderId, setFailedOrderId] = useState<number | null>(null);
  useMenu(setFailedOrderId);

  return (
    <>
      <Outlet />
      <Dialog
        open={failedOrderId !== null}
        onOpenChange={(open) => {
          if (!open) setFailedOrderId(null);
        }}
      >
        <DialogContent className="rounded-xl flex flex-col text-red-500 **:justify-center items-center bg-white p-5">
          <CircleAlert className="size-10 " />
          <DialogTitle className="text-lg font-semibold ">
            Order has been cancelled
          </DialogTitle>
        </DialogContent>
      </Dialog>
    </>
  );
}
