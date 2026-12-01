import { CircleAlert } from "lucide-react";
import { Outlet } from "react-router";
import {
  AlertDialog,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogTitle,
} from "@/app/components/ui/alert-dialog";
import useMenu from "../Hooks/useMenu";
import LegalFooter from "@/app/components/LegalFooter";


export default function MenuLayout() {
  const { showOrderCanceled, setShowOrderCanceled } = useMenu();

  return (
    <div className="min-h-dvh flex flex-col bg-[#F8FAFC]">
      <Outlet />
      <AlertDialog open={showOrderCanceled} onOpenChange={setShowOrderCanceled}>
        <AlertDialogContent className="w-[calc(100%-2rem)] rounded-3xl border border-[#ddcfc4] bg-[#fffaf6] p-8 data-[size=default]:max-w-sm">
          <div className="flex flex-col items-center gap-4 text-center">
            <div className="flex size-20 items-center justify-center rounded-full bg-red-100 text-red-700">
              <CircleAlert aria-hidden="true" className="size-9" />
            </div>
            <AlertDialogTitle className="text-2xl font-bold text-red-700">Order canceled</AlertDialogTitle>
            <AlertDialogCancel
              render={
                <button
                  type="button"
                  className="mt-2 w-full rounded-xl bg-red-700 py-3 font-semibold text-white transition hover:bg-red-800 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-700"
                />
              }
            >
              Got it
            </AlertDialogCancel>
          </div>
        </AlertDialogContent>
      </AlertDialog>
      <LegalFooter />
    </div>
  );
}

