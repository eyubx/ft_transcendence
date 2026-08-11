import "@/index.css";
import Navbar from "@/menu/components/navbar";
import Adds from "./adds";
import Food from "./choices";
export function Menu() {
  return (
    <>
      <Navbar />
      <Adds />
      <Food />
    </>
  ); 
}
