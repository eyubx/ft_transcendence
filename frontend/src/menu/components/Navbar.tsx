import { ShoppingCartIcon } from "lucide-react";
import { useState } from "react";
import { Bell } from 'lucide-react';
import { api } from '@/app/lib/http';
import {
  Dialog,
  DialogContent,
  DialogTrigger
} from "@/app/components/ui/dialog";
import Cart from "./Cart";
import { useOrderItem } from "./store/countstore";



export function ItemsNumber() {
  const { items } = useOrderItem()

  return (
    <div
      className="bg-white p-3  relative border-2 border-gray-200 rounded-full ">
      {
        items.length !== 0 &&
        <h4 className="top-1 right-1 bg-rose-600 rounded-full w-5 h-5  text-white flex items-center justify-center z-50 absolute">{items.length}</h4>
      }
      <ShoppingCartIcon className="sm:size-5 md:size-8" />
    </div>
  );
}
function Navbar() {
  const [open, setOpen] = useState(false);
  const { tableId } = useOrderItem();
  const callWaiter = async (tableId: number) => {
    const res = await api.put(`/menu/tables/needattention/${tableId}`);
    return res.data;
  }

  return (
    <nav className="sticky top-0 z-30 mb-6 border-b border-[#eadfd4] bg-[#f7f3ed]/95 px-4 py-4 backdrop-blur sm:px-6 lg:px-8">
      <div className="mx-auto flex w-full max-w-7xl items-center justify-between">
        <Dialog open={open} onOpenChange={setOpen}>
          <h1 className="text-2xl font-black tracking-tight sm:text-3xl">
            Orde<span className="text-[#e85d2a]">x</span>
          </h1>
          <DialogContent className={`bg-orange-50`}>
            <Cart setOpen={setOpen} />
          </DialogContent>
          <div className="flex items-center gap-2 sm:gap-3">
            <button
              onClick={() => callWaiter(tableId)}
              type="button"
              className="flex  items-center  justify-center gap-2 rounded-full border border-[#ddcfc4] bg-white px-3 text-md font-semibold transition active:scale-95 active:border-[#e85d2a] active:text-[#c94e20] sm:px-4"
            >
              <span className="hidden md:flex text-xl p-4">Call waiter</span>
              <Bell className="h-12 w-7 rounded-full" />
            </button>
            <DialogTrigger>
              <ItemsNumber />
            </DialogTrigger>
          </div>
        </Dialog>
      </div>
    </nav>
  );
}

export default Navbar;
