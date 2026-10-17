// import Categories  from "./Categories";
// import { SidebarContent, SidebarHeader, Sidebar,   } from "@/app/components/ui/sidebar";
// function SideBar({setSid}) {
//     return (
//         // <div className="flex flex-col bg-black">
//         //     <div className="flex flex-col m-6">
//                 // <h1 className="text-5xl text-white  font-bold">
//                 //     Orde<span className="text-orange-600">x</span>
//                 // </h1>
//                 // <h4 className="text-gray-400">Menu</h4>
//         //     </div>
//         //     <hr className="w-full"/>
//             // <Categories setSid={setSid} />
//         // </div>
//         <>
//         <SidebarProvider>

//         <Sidebar>
//             <SidebarHeader>
//                 <h1 className="text-5xl text-white  font-bold">
//                     Orde<span className="text-orange-600">x</span>
//                 </h1>
//                 <h4 className="text-gray-400">Menu</h4>
//             </SidebarHeader>
//             <SidebarContent>
//             <Categories setSid={setSid} />

//             </SidebarContent>
//         </Sidebar>
//         </SidebarProvider>
//         </>

//     );
// }

// export default SideBar;


// import Categories from "./Categories";
// import { useState } from "react";
// import {
//   SidebarProvider,
//   Sidebar,
//   SidebarHeader,
//   SidebarContent,
//   SidebarInset,
//   SidebarTrigger,
// } from "@/app/components/ui/sidebar";

// export function SideBar() {
//   const [sid, setSid] = useState<number | null>(null);

//   return (
//     <SidebarProvider>
//       <Sidebar className="border-r-0">
//         <SidebarHeader className="bg-black text-white p-5">
//           <h1 className="text-5xl font-bold">
//             Orde<span className="text-orange-600">x</span>
//           </h1>
//           <h4 className="text-gray-400">Menu</h4>
//         </SidebarHeader>

//         <SidebarContent className="bg-black text-white">
//           <Categories setSid={setSid} />
//         </SidebarContent>
//       </Sidebar>

//       <SidebarInset>
//         <header className="flex h-14 items-center px-4">
//           <SidebarTrigger />
//         </header>

//         <main className="flex-1 p-6">
                     
//         </main>
//       </SidebarInset>
//     </SidebarProvider>
//   );
// }

// export default SideBar;