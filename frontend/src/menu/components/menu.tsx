import "@/index.css";
import Navbar from "@/menu/components/navbar";
import Adds from "./adds";
import Choices  from "./choices";
import Body from "./choices";
export function Menu() {
  return (
    <>
      <Navbar />
      <Adds />
      <Body />
    </>
  ); 
}
