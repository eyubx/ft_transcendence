import "@/index.css";
import { useState } from "react";
import MiniChat from "./MiniChat";
import Navbar from "./Navbar";
import Products from "./Products";
import MenuBar from "./MenuBar";

// import OrderType from "./OrderType"
// import TableActivity from "./TablesActivity";
export function Menu() {
  const [sid, setSid] = useState(1);
  const [open, setOpen] = useState(0);
  const [fid, setFid] = useState(1);
  const [order, setOrder] = useState([]);
  return (

    <div className="text-black bg-gray-50 min-h-screen min-w-screen">
      <Navbar />
      <MenuBar setSid={setSid} />
      <Products
        sid={sid}
        setSid={setSid}
        setOpen={setOpen}
        setFid={setFid}
        setOrder={setOrder}
      />
      <MiniChat />
    </div>

  );
}

