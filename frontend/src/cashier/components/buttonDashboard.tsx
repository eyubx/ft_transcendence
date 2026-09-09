import { LogOut } from "lucide-react";
import { NavLink} from "react-router";

type Link = {
  to: string;
  alt: string;
  icon: string;
  style_img?: string;
  style_p?: string;
}

const dashboardLinks: Link[]  = [
  {
    to:"orders",
    alt:"Orders-icon",
    icon : "/images/icons-cashier/orders.svg",
    style_img: "mb-1 h-auto w-6 max-w-full",
    style_p: "wrap-break-word text-center font-geist text-sm font-bold text-white lg:text-base",
  },
  {
    to:"tables",
    alt:"Tables-icon",
    icon:"/images/icons-cashier/tables.svg",
    style_img: "mb-1 h-auto w-6 max-w-full",
    style_p: "wrap-break-word text-center font-geist text-sm font-bold text-white lg:text-base",
  },
  {
    to:"reports",
    alt:"Reports-icon",
    icon:"/images/icons-cashier/reports.svg",
    style_img: "mb-1 h-auto w-6 max-w-full",
    style_p: "wrap-break-word text-center font-geist text-sm font-bold text-white lg:text-base",
  }
];


export default function ButtonDashboard() {
  return (
    <div className="mt-36 grid w-full grid-cols-1 gap-0 p-0">

        {dashboardLinks.map((info) => (
            <NavLink
              key={info.to}
              to={info.to}
              className={({isActive}) => `flex min-h-24 w-full flex-col items-center justify-center rounded-2xl ${isActive ? "bg-[#c43e18]" : "" }` }
            >
              <img src={info.icon} alt={info.alt} className={info.style_img}/>
              <p className={info.style_p}>
                {info.to}
              </p>
            </NavLink>
            
        ))}
    </div>
  );
}




// export default function ButtonDashboard() {
//   return (
//     <div className="grid w-full grid-cols-1 gap-0 p-0">
//         <button className="flex active:bg-[#c43e18] min-h-20 w-full flex-col items-center justify-center  px-1 py-2  md:min-h-24 md:p-0 lg:min-h-24 mt-40 rounded-2xl">
//             <img src="/images/icons-cashier/orders.svg" alt="Orders" className="mb-1 h-auto w-6 max-w-full" />
//           <p className="wrap-break-word text-center font-geist text-sm font-bold text-white lg:text-base">Orders</p>
//         </button>
//         <button className="flex active:bg-[#c43e18] min-h-20 w-full flex-col items-center justify-center px-1 py-2 md:min-h-24 md:p-0 lg:min-h-24 rounded-2xl ">
//             <img src="/images/icons-cashier/tables.svg" alt="Tables" className="mb-1 h-auto w-6 max-w-full" />
//           <p className="wrap-break-word text-center font-geist text-sm font-bold text-white lg:text-base">Tables</p>
//         </button>
//         <button className="flex active:bg-[#c43e18] min-h-20 w-full flex-col items-center justify-center  px-1 py-2 md:min-h-24 md:p-0 lg:min-h-24 rounded-2xl">
//           <img src="/images/icons-cashier/reports.svg" alt="Reports" className="mb-1 h-auto w-6 max-w-full" />
//           <p className="wrap-break-word text-center font-geist text-sm font-bold text-white lg:text-base">Reports</p>
//         </button>
//     </div>
//   );
// }

export function ButtonExit()
{
  return (
      <button className="mb-3 flex min-h-20 flex-col items-center justify-center rounded-2xl bg-[#B83B17] md:w-full lg:w-[86%]"> 
           <LogOut className="text-white " />
      </button>
  );
  
}