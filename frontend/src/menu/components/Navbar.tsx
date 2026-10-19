import { ShoppingCart } from "lucide-react";
import { Bell } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogTrigger
} from "@/app/components/ui/dialog";
import { TextAlignJustify } from "lucide-react";

import Cart from "./Cart";
import { useSidebar } from "@/app/components/ui/sidebar";
import { Button } from "@base-ui/react";
function Navbar({ categooryName }) {
  const {toggleSidebar} = useSidebar();
  console.log(categooryName);
  return (
    <nav className="mt-0 sticky flex-1 top-0  flex items-center justify-between px-5 py-3 bg-white ">
      <Dialog>
        <DialogContent className={`bg-orange-50`}>
          <Cart />
        </DialogContent>
        <div className="flex gap-3  ">
          <Button onClick={toggleSidebar} type="button"   className="flex md:hidden items-center justify-center rounded-lg hover:text-orange-600 " >
            <TextAlignJustify className="size-6" />
          </Button>
          <h1 className="font-semibold text-xl">{categooryName}</h1>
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

