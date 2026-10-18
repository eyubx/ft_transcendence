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


export function Menu() {
  const [sid, setSid] = useState(1);
  const [open, setOpen] = useState(0);
  const [fid, setFid] = useState(1);
  const [order, setOrder] = useState([]);
  const [categooryName, setcategooryName] = useState("Fast food");
  return (

<SidebarProvider defaultOpen={true} >
  <Sidebar  collapsible="icon" className="border-r-0">
    <SidebarHeader
      className="
        bg-black text-white
        flex flex-row items-center justify-between
        p-3
        group-data-[collapsible=icon]:p-1
        group-data-[collapsible=icon]:justify-center
      "
    >
      <div className="group-data-[collapsible=icon]:hidden">
        <h1 className="text-3xl font-bold">
          Orde<span className="text-orange-600">x</span>
        </h1>
        <h4 className="text-sm text-gray-400">Menu</h4>
      </div>

      <SidebarTrigger
        className="
          shrink-0
          hover:bg-orange-600
          hover:text-white
          group-data-[collapsible=icon]:size-10!
          [&>svg]:size-6!
        "
      />
    </SidebarHeader>

    <SidebarContent className="bg-black text-white">
      <Categories sid={sid} setSid={setSid} setcategoryName={setcategooryName}/>
    </SidebarContent>
  </Sidebar>

  <SidebarInset className="flex min-h-svh min-w-0 flex-col">
    <header className="sticky top-0 z-50 shrink-0">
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

