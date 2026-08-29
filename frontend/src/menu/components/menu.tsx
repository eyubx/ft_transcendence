import "@/index.css";
import Navbar from "@/menu/components/navbar";
import Adds from "./adds";
import Food from "./food";
// import Choices from "./choices";
export function Menu() {
  return (
    <>
      <Navbar />
      <Adds />
      <Food />
    </>
  ); 
}
