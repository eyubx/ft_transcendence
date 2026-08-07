import "@/index.css";
import Navbar from "@/components/ui/navbar.tsx";
import Adds from "./adds";
import Choices  from "./choices";
export function Menu() {
  return (
    <>
      <Navbar />
      <Adds />
      <Choices />
    </>
  ); 
}
