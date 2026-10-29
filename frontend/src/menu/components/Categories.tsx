import { useState, useEffect } from "react";
import {
  Menubar,
  MenubarMenu,
  MenubarTrigger,
} from "@/app/components/ui/menubar";
import { api } from "@/app/lib/http";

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
    api.get("/menu/categories").then((res) => setData(res.data)) },
  []); 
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