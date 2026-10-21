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

      <div className="">

          {/* <SidebarHeader
            // className=" bg-black text-white flex flex-row items-center justify-between p-3  group-data-[collapsible=icon]:p-1 group-data-[collapsible=icon]:justify-center">
            // <div className="group-data-[collapsible=icon]:hidden">
            //   
            //   <h4 className="text-sm text-gray-400">Menu</h4>
            // </div>


          </SidebarHeader> */}

          {/* <SidebarContent className="bg-black text-white">
          </SidebarContent> */}

          {/* <Categories sid={sid} setSid={setSid}  /> */}

          <Navbar  />
          <MenuBar  setSid={setSid} />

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

