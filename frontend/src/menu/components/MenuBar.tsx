import { MenubarMenu, MenubarTrigger } from "@/app/components/ui/menubar";
import { Menubar } from "@base-ui/react";
import { useState, useEffect } from "react";

type Category = {
  id: number;
  title: string;
  avatar: string;
};
function MenuBar() {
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
        <Menubar className="flex justify-between">
            {

                data.map(c => 
                    <MenubarMenu >
                <MenubarTrigger className="bg-orange-500">{c.title}</MenubarTrigger>
            </MenubarMenu>
            )
        }
        </Menubar>
    );
}

export default MenuBar;