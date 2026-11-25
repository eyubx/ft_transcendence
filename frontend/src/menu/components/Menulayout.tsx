import { Outlet } from "react-router";
import useMenu from "../Hooks/useMenu";


export default function MenuLayout() {
  useMenu();

  return <Outlet />;
}