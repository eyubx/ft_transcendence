import "@/index.css";
import Navbar from "@/components/ui/navbar.tsx";
import Adds from "./adds";
import Plats from "./plats";
import Choicebar  from "./choicebar";
export function Menu() {
  return (
    <>
      <Navbar />
      <Adds />
      <Choicebar />
      <Plats />
    </>
  ); 
}
