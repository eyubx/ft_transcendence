import "@/index.css";
import { useState } from "react";
import MiniChat from "./MiniChat";
import Navbar from "./Navbar";
import Products from "./Products";
import MenuBar from "./MenuBar";
import { Clock3, CircleCheck, ChefHat, Utensils } from "lucide-react";
import Orders from "./Order";

export function Menu() {
  const [sid, setSid] = useState(1);
  const [open, setOpen] = useState(0);
  const [fid, setFid] = useState(1);
  const [order, setOrder] = useState([]);
  return (
    <div className="min-h-screen overflow-x-hidden bg-[#f7f3ed] text-[#241b16]">
      <Navbar />

      <main className="mx-auto w-full max-w-7xl px-4 pb-24 sm:px-6 lg:px-8">
        <section className="mb-8 rounded-[2rem] bg-[#241b16] px-5 py-8 text-[#fffaf4] sm:px-8 sm:py-10 lg:flex lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.22em] text-[#f6b08a]">Today at Ordex</p>
            <h1 className="max-w-xl text-3xl font-semibold tracking-tight sm:text-5xl">Good food, made simple.</h1>
            <p className="mt-4 max-w-lg text-sm leading-6 text-[#d9c9bd] sm:text-base">Choose your favourites, customise your plate, and follow your order from the kitchen to your table.</p>
          </div>
          <div className="mt-7 flex shrink-0 items-center gap-3 rounded-2xl border border-[#55443a] bg-[#30231d] px-4 py-3 lg:mt-0">
            <Clock3 className="size-5 text-[#f6b08a]" />
            <div><p className="text-xs text-[#d9c9bd]">Average preparation</p><p className="font-semibold">15–20 minutes</p></div>
          </div>
        </section>
        <section className="mb-8 rounded-2xl border border-[#eadfd4] bg-white p-4 px-6 text-[#241b16] shadow-sm transition hover:border-[#f2b28e] hover:shadow-md" aria-label="Order progress">
          <div className="mb-4 flex items-center justify-between gap-3"><div><p className="text-xs font-bold uppercase tracking-[0.18em] text-[#9a8172]">Order progress</p><h2 className="mt-1 text-lg font-semibold">From kitchen to table</h2></div><span className="rounded-full bg-[#fff1e8] px-3 py-1 text-xs font-bold text-[#c94e20]">IDLE</span></div>
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-5">
            {[["IDLE", "Waiting", Clock3], ["PREPARING", "Cooking", ChefHat], ["PREPARED", "Ready", CircleCheck], ["SERVED", "Enjoy", Utensils], ["PAID", "Complete", CircleCheck]].map(([status, label, Icon], index) => <div key={status as string} className={`flex items-center gap-2 rounded-xl border px-3 py-3 ${index === 0 ? "border-[#f2b28e] bg-[#fff7f1]" : "border-[#eee6df] bg-[#fcfaf8]"}`}><Icon className={`size-4 shrink-0 ${index === 0 ? "text-[#e85d2a]" : "text-[#9a8172]"}`} /><div className="min-w-0"><p className="truncate text-[11px] font-bold tracking-wide text-[#6f5b4e]">{status as string}</p><p className="truncate text-xs text-[#9a8172]">{label as string}</p></div></div>)}
          </div>
        </section>
        <MenuBar setSid={setSid} />
        <Products sid={sid} setSid={setSid} setOpen={setOpen} setFid={setFid} setOrder={setOrder} />
      </main>
      <MiniChat />
      <Orders />
    </div>

  );
}
