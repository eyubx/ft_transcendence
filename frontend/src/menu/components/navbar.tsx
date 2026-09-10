import { ShoppingCart } from "lucide-react";
import { Bell } from 'lucide-react';


function Navbar() {
  return (
    <nav className="sticky top-0 flex items-center justify-between px-5 py-3 bg-white shadow">
      <div className="flex items-center gap-10 ">
        
        <div>
          <h1 className="text-3xl font-bold">Hungry?</h1>
          <p>Let's eat something Delcious😋</p>
        </div>
      </div>
      <div className="flex gap-3">
        <button className="flex gap-3 p-3 hover:bg-gray-100 hover:shadow border m-t rounded-3xl">
          <p>Call waiter</p>
          <Bell />
        </button>
        <button className="rounded-full p-2 hover:bg-gray-100 cursor-pointer">
          <ShoppingCart className="size-7" />
        </button>
      </div>
    </nav>
  );
}

export default Navbar;
