import { LogOut } from "lucide-react";
import { NavLink, useNavigate } from "react-router";
import { useAuthStore } from "@/accounts/authStore";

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


export default function ButtonDashboard({ mobile = false }: { mobile?: boolean }) {
  return (
    <div className={mobile ? "contents" : "mt-36 grid w-full grid-cols-1 gap-0 p-1"}>

        {dashboardLinks.map((info) => (
            <NavLink
              key={info.to}
              to={info.to}
              className={({isActive}) => 
                  `flex ${mobile ? 
                      "min-h-10 gap-1 rounded-base text-xs"
                        : "min-h-24 rounded-base"} w-full flex-col items-center justify-center ${isActive ? "bg-[#c43d18] border-b-4 border-[#71250f]" : "" }` }
            >
              <img src={info.icon} alt="{info.alt}" className={info.style_img}/>
              <p className={info.style_p}>
                {info.to}
              </p>
            </NavLink>
            
        ))}
    </div>
  );
}


export function ButtonExit({ mobile = false }: { mobile?: boolean })
{
  const logout = useAuthStore((state) => state.logout);
  const navigate = useNavigate();

const handleLogout = async () => {
  try {
    await logout();
  } catch {
    navigate("/accounts/switch", {
      replace: true,
    });
    return;
  }

  navigate("/accounts/switch", { replace: true });
};

  return (
      <button type="button" aria-label="Sign out" className={mobile ? "flex min-h-14 flex-col items-center justify-center gap-1 rounded-base text-xs text-white" : "mb-3 flex min-h-20 flex-col items-center justify-center rounded-base bg-[#B83B17] md:w-full lg:w-[86%]"} onClick={() => void handleLogout()}>
           <LogOut aria-hidden="true" className="text-white " />
           {mobile && <span>Sign out</span>}
      </button>
  );
  
}
