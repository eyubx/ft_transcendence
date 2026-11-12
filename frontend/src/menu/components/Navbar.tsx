import { Check, CheckCircle2, CheckCircle2Icon, ShoppingCartIcon, VaultIcon, X } from "lucide-react";
import { useEffect, useState } from "react";
import { Bell } from 'lucide-react';
import { api } from '@/app/lib/http';
import {
  Dialog,
  DialogContent,
  DialogTrigger
} from "@/app/components/ui/dialog";
import Cart from "./Cart";
import { useOrder } from "../store/useOrder";
import { useBlocker, useLocation, useNavigate, useNavigationType } from "react-router";



export function ItemsNumber() {
  const { items } = useOrder()

  return (
    <div
      className="bg-white p-3  relative border-2 border-gray-200 rounded-full ">
      {
        items.length !== 0 &&
        <h4 className="top-1 right-1 bg-rose-600 rounded-full w-5 h-5  text-white flex items-center justify-center z-40 absolute">{items.length}</h4>
      }
      <ShoppingCartIcon className="sm:size-5 md:size-8" />
    </div>
  );
}
export function Notify() {
  console.log("hhh");
  return (
    <div className="fixed flex items-center  justify-center animate-in fade-in duration-500 text-2xl p-4 gap-1 font-medium text-white bg-green-600 right-100 rounded-2xl top-0 m-4 z-50 ">
      <CheckCircle2Icon className="size-7" />
      <p>
        Waiter is coming soon!
      </p>
    </div>
  );
}

function Navbar() {
  const [open, setOpen] = useState(false);
  const [showing, setShowing] = useState(false);
  const [cooldown, setCooldown] = useState(0);
  const { tableId } = useOrder();

  useEffect(() => {
    if (cooldown === 0) return;

    const time = setTimeout(() => {
      setCooldown(cooldown - 1);
    }, 1000);

    return () => clearTimeout(time);
  }, [cooldown]);

  const callWaiter = async (tableId: number) => {
    if (cooldown > 0) return;
    const res = await api.put(`/menu/tables/needattention/${tableId}`);
    setCooldown(30);
    setShowing(true);
    setTimeout(() => {
      setShowing(false);
    }, 1000);
    return res.data;
  }
  const navigate = useNavigate();
  const action = useNavigationType();
  const block = useBlocker(() => action === "POP");
  
  
  
  const verifyPin = true;
  
  if (verifyPin && block.state === "blocked") {
    block.proceed();
  }

  const fly = () => {
    // close the sessio the client 
    verifyPin ? navigate("/menu") : null;
  }


  return (
    <nav className="sticky top-0 z-30 mb-6 border-b border-[#eadfd4] bg-[#f7f3ed]/95 px-4 py-4 backdrop-blur sm:px-6 lg:px-8">
      <div className="flex flex-col">
        {showing && <Notify />}
      </div>
      <div className="mx-auto flex w-full max-w-7xl items-center justify-between">
        <Dialog open={open} onOpenChange={setOpen}>
          <h1 className="text-2xl font-black tracking-tight sm:text-3xl">
            Orde<span className="text-[#e85d2a]">x</span>
          </h1>
          <DialogContent className={`bg-orange-50`}>
            <Cart setOpen={setOpen} />
          </DialogContent>
          <div className="flex items-center gap-2 sm:gap-3">

            <span
              onClick={fly}
              className="flex bg-white  items-center rounded-full text-2xl px-4 py-2 border active:scale-95 border-[#ddcfc4] ">close session <X /> </span>
            <button
              onClick={() => !cooldown ? callWaiter(tableId) : null}
              disabled={cooldown > 0}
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
