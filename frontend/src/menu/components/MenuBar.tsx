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
    <Menubar className="mb-6 flex w-full gap-2 overflow-x-auto border-0 bg-transparent p-0 pb-1">
      {

        data.map(c =>
          <MenubarMenu key={c.id}>
            <MenubarTrigger onClick={() => setSid(c.id)} className="min-h-11 whitespace-nowrap rounded-full border border-[#ddcfc4] bg-white px-4 py-2.5 text-sm font-semibold text-[#6f5b4e] transition active:scale-95 active:border-[#e85d2a] active:bg-[#e85d2a] active:text-white sm:hover:border-[#e85d2a] sm:hover:bg-[#e85d2a] sm:hover:text-white">{c.title}</MenubarTrigger>
          </MenubarMenu>
        )
      }
    </Menubar>
  );
}

export default MenuBar;
