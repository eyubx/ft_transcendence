import { MenubarMenu, MenubarTrigger } from "@/app/components/ui/menubar";
import { Menubar } from "@base-ui/react";
import { useState, useEffect } from "react";

type Category = {
  id: number;
  title: string;
  avatar: string;
};
type CategoriesProps = {
  setSid: (id: number) => void;
};
function MenuBar({ setSid }: CategoriesProps) {
  const [data, setData] = useState<Category[]>([]);

  useEffect(() => {
    async function fetchCategories() {
      try {
        const res = await fetch(
          "http://localhost:8080/api/menu/categories"
        );

        if (!res.ok) {
          throw new Error("Failed to fetch categories");
        }

        const json: Category[] = await res.json();
        setData(json);
      } catch (error) {
        console.error(error);
      }
    }

    fetchCategories();
  }, []);
  return (
    <Menubar className="m-6 flex gap-5 ">
      {

        data.map(c =>
          <MenubarMenu key={c.id}>
            <MenubarTrigger onClick={() => setSid(c.id)} className="flex items-center justify-center border-black rounded-full w-30 hover:bg-orange-500 hover:text-white p-2 text-lg">{c.title}</MenubarTrigger>
          </MenubarMenu>
        )
      }
    </Menubar>
  );
}

export default MenuBar;