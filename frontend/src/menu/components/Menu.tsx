import "@/index.css";
import { useState } from "react";

import Choices from "./Choices";
import MiniChat from "./MiniChat";
import Navbar from "./Navbar";




import Categories from "./Categories";
import {
  SidebarProvider,
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarInset,
  SidebarTrigger,
  SidebarFooter
} from "@/app/components/ui/sidebar";


export function Menu() {
  const [sid, setSid] = useState(1);
  const [open, setOpen] = useState(0);
  const [fid, setFid] = useState(1);
  const [order, setOrder] = useState([]);
  return (
    <div className="flex min-w-screen min-h-screen bg-orange-50">

      <SidebarProvider>
        <Sidebar className="border-r-0">
          <SidebarHeader className="bg-black flex flex-row justify-between text-white p-5 shadow-white">
            <div>
              <h1 className="text-5xl font-bold">
                Orde<span className="text-orange-600">x</span>
              </h1>
              <h4 className="text-gray-400">Menu</h4>
            </div>
            <SidebarTrigger />
          </SidebarHeader>

          <SidebarContent className="bg-black text-white">
            <Categories setSid={setSid} />
          </SidebarContent>
        </Sidebar>
        <SidebarInset>
          <main className="flex-1 ">
            <div>
              <Navbar />
              <Choices sid={sid} setSid={setSid} setOpen={setOpen} setFid={setFid} setOrder={setOrder} />
              <MiniChat />
            </div>
          </main>
        </SidebarInset>
      </SidebarProvider>

    </div>

  );
}

