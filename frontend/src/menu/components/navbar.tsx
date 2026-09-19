import { ShoppingCart } from "lucide-react";
import { Bell } from 'lucide-react';
import {  DialogTrigger} from "@/app/components/ui/dialog";


function Navbar({setOpen}) {
  return (
    <nav className="sticky top-0 flex items-center justify-between px-5 py-3 bg-white shadow">
      <div className="flex items-center gap-10 ">
        <h1 className="text-6xl  font-bold">
          Orde<span className="text-orange-600">x</span>
        </h1>
      </div>
      <div className="flex gap-3">
        <button className="flex gap-3 p-3 hover:bg-gray-100 hover:shadow border m-t rounded-3xl">
          <p>Call waiter</p>
          <Bell />
        </button>
        <DialogTrigger>
        <button onClick={() => setOpen(0)} className="rounded-full p-2 hover:shadow  hover:bg-gray-100 cursor-pointer">
          <ShoppingCart className="size-7" />
        </button>
        </DialogTrigger>
      </div>
    </nav>
  );
}

export default Navbar;
