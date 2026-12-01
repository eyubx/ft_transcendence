import { Outlet } from "react-router";
import useMenu from "../Hooks/useMenu";
import LegalFooter from "@/app/components/LegalFooter";


export default function MenuLayout() {
  useMenu();

  return (
    <div className="min-h-dvh flex flex-col bg-[#F8FAFC]">
      <Outlet />
      <LegalFooter />
    </div>
  );
}