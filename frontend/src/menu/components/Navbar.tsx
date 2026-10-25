import { ShoppingCart } from "lucide-react";
import { useState } from "react";
but 
import { Bell } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogTrigger
} from "@/app/components/ui/dialog";


import Cart from "./Cart";
function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-30 mb-6 border-b border-[#eadfd4] bg-[#f7f3ed]/95 px-4 py-4 backdrop-blur sm:px-6 lg:px-8">
      <div className="mx-auto flex w-full max-w-7xl items-center justify-between">
      <Dialog open={open} onOpenChange={setOpen}>
        <h1 className="text-2xl font-black tracking-tight sm:text-3xl">
          Orde<span className="text-[#e85d2a]">x</span>
        </h1>
        <DialogContent className={`bg-orange-50`}>
          <Cart setOpen={setOpen}/>
        </DialogContent>
        <div className="flex items-center gap-2 sm:gap-3">
          <button
            type="button"
            aria-label="Call waiter"
            className="flex min-h-11 min-w-11 items-center justify-center gap-2 rounded-full border border-[#ddcfc4] bg-white px-3 text-sm font-semibold transition active:scale-95 active:border-[#e85d2a] active:text-[#c94e20] sm:px-4"
          >
            <span className="hidden sm:inline">Call waiter</span>
            <Bell className="size-4" />
          </button>
          <DialogTrigger
            aria-label="Open shopping cart"
            className="flex min-h-11 min-w-11 items-center justify-center rounded-full border border-[#ddcfc4] bg-white transition active:scale-95 active:border-[#e85d2a] active:text-[#c94e20]"
          >
            <ShoppingCart className="size-5" />
          </DialogTrigger>
        </div>
      </Dialog>
      </div>
    </nav>
  );
}

export default Navbar;
