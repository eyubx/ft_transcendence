import "@/index.css";
import Navbar from "@/menu/components/Navbar";
import { useState, useEffect, useRef } from "react";

import Choices from "./Choices";
import MiniChat from "./MiniChat";
import Categories from "./Categories";






export function Menu() {
  const [sid, setSid] = useState(0);
  const [open, setOpen] = useState(0);
  const [fid, setFid] = useState(1);
  const [order, setOrder] = useState([]);
  return (
    <div className="flex min-w-screen min-h-screen bg-orange-50">
      <div className="flex flex-col ">
        <div className="flex flex-col  items-center gap-10 ">
          <h1 className="text-6xl  font-bold">
            Orde<span className="text-orange-600">x</span>
          </h1>
          <h4>Menu</h4>
        </div>
        <Categories setSid={setSid} />
      </div>
      <div>
        <Navbar />
        <Choices sid={sid} setSid={setSid} setOpen={setOpen} setFid={setFid} setOrder={setOrder} />
        <MiniChat />
      </div>
    </div>

  );
}

