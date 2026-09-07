import { Input } from "@/app/components/ui/input";
import { ShoppingCart } from "lucide-react";
function Navbar() {
  return (
    <nav className="sticky top-0 flex items-center justify-between px-5 py-3 bg-white shadow">
      <div className="flex items-center gap-10 ">
        <h1 className="text-3xl font-bold">
          Orde<span className="text-orange-600">x</span>
        </h1>

        <Input
          placeholder="Search dishes..."
          className="xl:w-96  md:w-70 sm:w-50 rounded-full py-6 focus:ring-0"
        />
      </div>

      <button className="rounded-full p-2 hover:bg-gray-100 cursor-pointer">
        <ShoppingCart className="size-7" />
      </button>
    </nav>
  );
}

export default Navbar;
