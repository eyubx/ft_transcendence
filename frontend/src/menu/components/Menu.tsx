import "@/index.css";
import { useState } from "react";
import MiniChat from "./MiniChat";
import Navbar from "./Navbar";
import Products from "./Products";
import MenuBar from "./MenuBar";
import { Clock3 } from "lucide-react";
import { useNavigationStore } from "../store/useNavigationStore";
import { useBlocker } from "react-router";

export function Menu() {
  const [sid, setSid] = useState(1);
  useNavigationStore.getState().blockNavigation();
  useBlocker(() => useNavigationStore.getState().isBlocked);
  return (
    <div className="min-h-screen  bg-[#F8FAFC] text-[#241b16]">
      <Navbar />

      <main className="mx-auto w-full max-w-7xl px-4 pb-24 sm:px-6 lg:px-8">
        <section className="mb-8 rounded-[2rem] bg-white px-5 py-8  sm:px-8 sm:py-10 lg:flex lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.22em] text-[#e9996e]">Today at Ordex</p>
            <h1 className="max-w-xl text-3xl font-semibold tracking-tight text-black sm:text-5xl">Good food, made simple.</h1>
            <p className="mt-4 max-w-lg text-sm leading-6 text-[#868280] sm:text-base">Choose your favourites, customise your plate, and follow your order from the kitchen to your table.</p>
          </div>
          <div className="mt-7 flex shrink-0 items-center gap-3 rounded-2xl border border-black px-4 py-3 lg:mt-0">
            <Clock3 className="size-5 text-[#ee6f2a]" />
            <div><p className="text-xs text-[#9b795f]">Average preparation</p><p className="font-semibold">15-20 minutes</p></div>
          </div>
        </section>
        <MenuBar setSid={setSid} />
        <Products sid={sid} />
      </main>
      <MiniChat />
    </div>

  );
}
