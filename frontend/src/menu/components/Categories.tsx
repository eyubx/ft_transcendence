import { useState, useEffect } from "react";
import {
  Menubar,
  MenubarMenu,
  MenubarTrigger,
} from "@/app/components/ui/menubar";

type Category = {
  id: number;
  title: string;
  avatar: string;
};

type CategoriesProps = {
  sid: number;
  setSid: (id: number) => void;
};

function Categories({ setSid, sid }: CategoriesProps) {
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
    <Menubar className="flex flex-col gap-2 m-3 group-data-[collapsible=icon]:mx-0 group-data-[collapsible=icon]:items-center">
      {data.map((c) => (
        <MenubarMenu  key={c.id}>
          <MenubarTrigger
            onClick={() => setSid(c.id)}
            className={`
              w-full cursor-pointer rounded-lg p-3
              transition-colors duration-200
              hover:bg-orange-600/20 hover:text-orange-500
              ${sid === c.id ? "bg-orange-600 text-white" : ""}
            `}
          >
            {c.title}
          </MenubarTrigger>
        </MenubarMenu>
      ))}
    </Menubar>
  );
}

export default Categories;