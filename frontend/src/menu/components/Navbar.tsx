import { CheckCircle2Icon, PowerCircleIcon, ShoppingCartIcon } from "lucide-react";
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
import { useBlocker, useNavigate, useNavigationType } from "react-router";
import { useMutation } from "@tanstack/react-query";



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
export function Notify() {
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

  const { mutate: callWaiter } = useMutation({
    mutationFn: async (tableId: number) => {
      if (cooldown > 0) return;

      const res = await api.put(`/menu/tables/needattention/${tableId}`);
      return res.data;

    },
    onSuccess: () => {
      setCooldown(30);
      setShowing(true);
      setTimeout(() => {
        setShowing(false);
      }, 1000);
    }

  })

  // const callWaiter = async (tableId: number) => {
  //   if (cooldown > 0) return;
  //   try {
  //     // check about use mutation in the coull down 
  //     const res = await api.put(`/menu/tables/needattention/${tableId}`);
  //     console.log("status : " + res.status);
  //     console.log("headers : " + res.headers);
  //     console.log("data : " + res.data);
  //   } catch (error) {
  //     console.error(error);
  //   }

  //   setCooldown(30);
  //   setShowing(true);
  //   setTimeout(() => {
  //     setShowing(false);
  //   }, 1000);
  // }
  const navigate = useNavigate();
  const action = useNavigationType();
  const block = useBlocker(() => action === "POP");



  const verifyPin = false;
  useEffect(() => {

    if (verifyPin && block.state === "blocked") {
      block.proceed();
    }
  }, [verifyPin])

  const { mutate } = useMutation({
    mutationFn: async (tableId: number) => {

      const res = await api.delete(`/menu/tables/${tableId}/session`);
      // close the sessio the client 

      console.log(res.status);
    }
  })
  verifyPin ? navigate("/menu") : null;


  return (
    <nav className="sticky top-0 z-50 mx-auto w-full max-w-7xl mb-6 border-b border-[#eadfd4] bg-[#F8FAFC] px-4 py-4  sm:px-6 lg:px-8">
      <div>
        <div className="flex flex-col">
          {showing && <Notify />}
        </div>
        <div className="flex items-center justify-between">
          <Dialog open={open} onOpenChange={setOpen}>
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
            <DialogContent className={`bg-orange-50`}>
              <Cart setOpen={setOpen} />
            </DialogContent>
            <div className="flex items-center gap-2 sm:gap-3">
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
              <div className="bg-white border border-[#ddcfc4] active:shadow transition active:border-orange-600 rounded-full p-3 active:scale-95">
                < PowerCircleIcon
                  onClick={() => mutate(tableId)}
                  className="text-[#f74812] size-8 " />
              </div>
            </div>
          </Dialog>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
