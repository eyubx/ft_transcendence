import { toast } from "@/app/components/ui/toast";
import { BellRing, ShoppingCartIcon } from "lucide-react";
import { useEffect, useState } from "react";
import { Bell } from 'lucide-react';
import { api } from '@/app/lib/http';
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogTitle,
  DialogTrigger
} from "@/app/components/ui/dialog";
import Cart from "./Cart";
import { useOrder } from "../store/useOrder";
import { useMutation } from "@tanstack/react-query";
import StatusOrder from "./StatusOrder";



export function ItemsNumber() {
  const { items } = useOrder()

  return (
    <div
      className="bg-white p-3  transition  active:border-orange-700 active:text-[#c94e20] active:scale-95 relative border border-gray-200 rounded-full ">
      {
        items.length !== 0 &&
        <h4 className="top-1 right-1 bg-rose-600  rounded-full w-5 h-5  text-white flex items-center justify-center z-40 absolute">{items.length}</h4>
      }
      <ShoppingCartIcon className="sm:size-5  md:size-8" />
    </div>
  );
}


function Navbar() {
  const [open, setOpen] = useState(false);
  const [attentionOpen, setAttentionOpen] = useState(false);
  const [cooldown, setCooldown] = useState(0);
  const { tableId } = useOrder();

  useEffect(() => {
    if (cooldown === 0) return;

    const time = setTimeout(() => {
      setCooldown(cooldown - 1);
    }, 1000);

    return () => clearTimeout(time);
  }, [cooldown]);

  const { mutate: callWaiter, isPending: callingWaiter } = useMutation({
    mutationFn: async (tableId: number) => {
      if (cooldown > 0) return;
      
      const res = await api.put(`/menu/tables/needattention/${tableId}`);
      return res.data;

    },
    onSuccess: () => {
      setCooldown(30);
      setAttentionOpen(true);
    },
    onError: () => toast.add({ title: "Unable to call waiter", description: "Please try again.", type: "error" }),

  })

  return (
    <nav className="sticky top-0 z-50 mx-auto w-full max-w-7xl mb-6 border-b border-[#eadfd4] bg-[#F8FAFC] px-4 py-4  sm:px-6 lg:px-8">
      <div>
        <div className="flex flex-col">
        </div>
        <div className="flex items-center justify-between">
          <div
            className="text-[2.5rem] font-bold leading-5 tracking-tight text-stock-surface"
          >
            <h1>
              Orde<span className="font-extralight text-stock-accent">x</span>{" "}
            </h1>
            <span className="text-sm tracking-tight font-light text-stock-accent">
              Menu
            </span>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            <StatusOrder />
            {
              useOrder.getState().type === "DINE_IN" ?
                <Dialog open={attentionOpen} onOpenChange={setAttentionOpen}>
                  <button
                    type="button"
                    aria-haspopup="dialog"
                    aria-expanded={attentionOpen}
                    onClick={() => callWaiter(tableId)}
                    disabled={cooldown > 0 || callingWaiter}
                    className="flex  items-center justify-center gap-2 rounded-full border border-[#ddcfc4] bg-white px-3 text-md font-semibold transition active:scale-95 active:border-[#e85d2a] active:text-[#c94e20] sm:px-4"
                  >
                    <span className="hidden md:flex text-xl p-4">Call waiter</span>
                    <Bell className="h-12 w-7 rounded-full" />
                  </button>
                  <DialogContent className="max-w-sm rounded-3xl border-[#ddcfc4] bg-[#fffaf6] p-8">
                    <div className="flex flex-col items-center gap-4 text-center">
                      <div className="flex size-20 items-center justify-center rounded-full bg-[#ffeadc]">
                        <BellRing className="size-9 text-[#e85d2a]" />
                      </div>
                      <DialogTitle className="text-2xl font-bold text-[#333232]">
                        A waiter is on the way!
                      </DialogTitle>
                      <DialogClose className="mt-2 w-full rounded-xl bg-[#e85d2a] py-3 font-semibold text-white transition hover:bg-[#d65020] active:scale-95">
                        Got it
                      </DialogClose>
                    </div>
                  </DialogContent>
                </Dialog>
                : null
            }
            <Dialog open={open} onOpenChange={setOpen}>
              <DialogContent className="bg-orange-50" showCloseButton={false}>
                <Cart setOpen={setOpen} />
              </DialogContent>

              <DialogTrigger>
                <ItemsNumber />
              </DialogTrigger>
            </Dialog>
          </div>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
