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
    style_img: "mb-1 h-auto w-5 max-w-full sm:w-6",
    style_p: "wrap-break-word text-center font-geist text-xs font-bold text-white sm:text-sm lg:text-base",
  },
  {
    to:"tables",
    alt:"Tables-icon",
    icon:"/images/icons-cashier/tables.svg",
    style_img: "mb-1 h-auto w-5 max-w-full sm:w-6",
    style_p: "wrap-break-word text-center font-geist text-xs font-bold text-white sm:text-sm lg:text-base",
  },
  {
    to:"reports",
    alt:"Reports-icon",
    icon:"/images/icons-cashier/reports.svg",
    style_img: "mb-1 h-auto w-5 max-w-full sm:w-6",
    style_p: "wrap-break-word text-center font-geist text-xs font-bold text-white sm:text-sm lg:text-base",
  }
];


export default function ButtonDashboard() {
  return (
    <div className="grid w-full grid-cols-3 gap-1 p-1 sm:gap-2 sm:p-2 md:grid-cols-1 md:p-0 mt-36">

        {dashboardLinks.map((info) => (
            <NavLink
              key={info.to}
              to={info.to}
              className={({isActive}) => `flex min-h-20 w-full flex-col items-center justify-center  px-1 py-2  md:min-h-24 md:p-0 lg:min-h-24 rounded-2xl ${isActive ? "bg-[#c43e18]" : "" }` }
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
//     <div className="grid w-full grid-cols-3 gap-1 p-1 sm:gap-2 sm:p-2 md:grid-cols-1 md:p-0 ">
//         <button className="flex active:bg-[#c43e18] min-h-20 w-full flex-col items-center justify-center  px-1 py-2  md:min-h-24 md:p-0 lg:min-h-24 mt-40 rounded-2xl">
//             <img src="/images/icons-cashier/orders.svg" alt="Orders" className="mb-1 h-auto w-5 max-w-full sm:w-6" />
//           <p className="wrap-break-word text-center font-geist text-xs font-bold text-white sm:text-sm lg:text-base">Orders</p>
//         </button>
//         <button className="flex active:bg-[#c43e18] min-h-20 w-full flex-col items-center justify-center px-1 py-2 md:min-h-24 md:p-0 lg:min-h-24 rounded-2xl ">
//             <img src="/images/icons-cashier/tables.svg" alt="Tables" className="mb-1 h-auto w-5 max-w-full sm:w-6" />
//           <p className="wrap-break-word text-center font-geist text-xs font-bold text-white sm:text-sm lg:text-base">Tables</p>
//         </button>
//         <button className="flex active:bg-[#c43e18] min-h-20 w-full flex-col items-center justify-center  px-1 py-2 md:min-h-24 md:p-0 lg:min-h-24 rounded-2xl">
//           <img src="/images/icons-cashier/reports.svg" alt="Reports" className="mb-1 h-auto w-5 max-w-full sm:w-6" />
//           <p className="wrap-break-word text-center font-geist text-xs font-bold text-white sm:text-sm lg:text-base">Reports</p>
//         </button>
//     </div>
//   );
// }

export function ButtonExit()
{
  return (
      <button className="flex min-h-20  flex-col items-center justify-center bg-[#B83B17] px-1 py-2 sm:min-h-24 md:min-h-20 md:px-1 lg:min-h-20   mb-3 rounded-2xl md:w-[90%] lg:w-[86%]"> 
           <LogOut className="text-white " />
      </button>
  );
  
}