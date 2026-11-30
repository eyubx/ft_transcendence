import { CircleAlert } from "lucide-react";
import { Outlet } from "react-router";
import {
  AlertDialog,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogTitle,
} from "@/app/components/ui/alert-dialog";
import useMenu from "../Hooks/useMenu";


export default function MenuLayout() {
  const { showOrderCanceled, setShowOrderCanceled } = useMenu();

  return (
    <>
      <Outlet />
      <AlertDialog open={showOrderCanceled} onOpenChange={setShowOrderCanceled}>
        <AlertDialogContent className="gap-5 rounded-xl bg-white p-6 ">
          <div className="flex flex-col items-center gap-3 text-center text-red-500">
            <CircleAlert className="size-10" />
            <AlertDialogTitle className="text-lg font-semibold">Order canceled</AlertDialogTitle>
          </div>
          <AlertDialogCancel className="min-h-11 min-w-20 justify-self-center">OK</AlertDialogCancel>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}
