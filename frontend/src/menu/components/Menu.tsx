import "@/index.css";
import { useState } from "react";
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
} from "@/app/components/ui/sidebar";
import Products from "./Products";

import {
  NativeSelect,
  NativeSelectOption,
} from "@/app/components/ui/native-select"

export function NativeSelectDemo() {
  return (
    <NativeSelect>
      <NativeSelectOption value="">Select status</NativeSelectOption>
      <NativeSelectOption value="todo">Todo</NativeSelectOption>
      <NativeSelectOption value="in-progress">In Progress</NativeSelectOption>
      <NativeSelectOption value="done">Done</NativeSelectOption>
      <NativeSelectOption value="cancelled">Cancelled</NativeSelectOption>
    </NativeSelect>
  )
}

export function Menu() {
  const [sid, setSid] = useState(1);
  const [open, setOpen] = useState(0);
  const [fid, setFid] = useState(1);
  const [order, setOrder] = useState([]);
  const [categooryName, setcategooryName] = useState("Fast food");
  return (

    <SidebarProvider style={
      {
        "--sidebar-width": "320px",
        "--sidebar-width-icon": "64px",
      } as React.CSSProperties
    } defaultOpen={true} >
      <div className="">

        <Sidebar collapsible="icon">
          <SidebarHeader
            className=" bg-black text-white flex flex-row items-center justify-between p-3  group-data-[collapsible=icon]:p-1 group-data-[collapsible=icon]:justify-center">
            <div className="group-data-[collapsible=icon]:hidden">
              <h1 className="text-3xl font-bold">
                Orde<span className="text-orange-600">x</span>
              </h1>
              <h4 className="text-sm text-gray-400">Menu</h4>
            </div>


          </SidebarHeader>

          <SidebarContent className="bg-black text-white">
            <Categories sid={sid} setSid={setSid} setcategoryName={setcategooryName} />
          </SidebarContent>
        </Sidebar>
      </div>

      <SidebarInset className="flex  flex-col">
        <header className="flex sticky top-0 z-50 shrink-0">

          <Navbar categooryName={categooryName} />
        </header>

        <main className="min-w-0 flex-1">
          <Products
            sid={sid}
            setSid={setSid}
            setOpen={setOpen}
            setFid={setFid}
            setOrder={setOrder}
          />
          <MiniChat />
        </main>
      </SidebarInset>
    </SidebarProvider>

  );
}

