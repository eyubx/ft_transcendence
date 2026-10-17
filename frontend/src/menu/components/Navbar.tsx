import { ShoppingCart } from "lucide-react";
import { Bell } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogTrigger
} from "@/app/components/ui/dialog";

import Cart from "./Cart";
function Navbar() {
  return (
    <nav className="sticky flex-1 top-0 h-25 flex items-center justify-between px-5 py-3 bg-white shadow">
      <Dialog>
        <DialogContent className={`bg-orange-50`}>
          <Cart />
        </DialogContent>
        <div className="flex gap-3  ">
          <div>
            {/* <h1 className="text-2xl font-semibold">comting</h1> */}
            {/* <h1>taneNum</h1> */}
          </div>

        </div>
        <div className="flex gap-3">
          <button className="flex gap-3 p-3 hover:bg-gray-100 hover:shadow border m-t rounded-3xl">
            <p>Call waiter</p>
            <Bell />
          </button>
          <DialogTrigger>
            <div className="rounded-full p-2 hover:shadow  hover:bg-gray-100 cursor-pointer">
              <ShoppingCart className="size-7" />
            </div>
          </DialogTrigger>
        </div>
      </Dialog>
    </nav>
  );
}

export default Navbar;

