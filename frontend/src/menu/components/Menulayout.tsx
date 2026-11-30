import { Outlet } from "react-router";
import useMenu from "../Hooks/useMenu";
import LegalFooter from "@/app/components/LegalFooter";


export default function MenuLayout() {
  useMenu();

  return (
    <div className="min-h-dvh flex flex-col bg-orange-50">
      <Outlet />
      <LegalFooter />
    </div>
  );
}