import { useState, useEffect } from "react";
import { DynamicIcon, type IconName } from "lucide-react/dynamic";
import { SidebarMenuButton } from "@/app/components/ui/sidebar";

function Categories({ setSid, sid, setcategoryName }) {
  const [data, setData] = useState<{ image: string, title: string, id: number, avatar: string }[]>([]);
  const [selected, setSetected] = useState<number | null>(1);
  useEffect(() => {
    async function fetchCategories() {
      try {
        const res = await fetch("http://localhost:8080/api/menu/categories");

        if (!res.ok) {
          throw new Error("Failed to fetch categories");
        }

        const json = await res.json();
        setData(json);

      } catch (error) {
        console.error(error);
      }
    }

    fetchCategories();
  }, []);

  return (
    <div className="flex flex-col gap-2 m-3 group-data-[collapsible=icon]:mx-0 group-data-[collapsible=icon]:items-center">
      {data.map((c) => (
        <SidebarMenuButton
          key={c.id}

          isActive={sid === c.id }
          tooltip={c.title}
          onClick={() => {setSid(c.id); setcategoryName(c.title);}}
          className="
        h-12
        transition-colors duration-200

        hover:bg-orange-600/20
        hover:text-orange-500

        data-[active=true]:bg-orange-600
        data-[active=true]:text-white
        data-[active=true]:hover:bg-orange-700

        group-data-[collapsible=icon]:size-10!
        group-data-[collapsible=icon]:justify-center
        [&>svg]:size-7!
      "
        >
          <DynamicIcon name={c.avatar as IconName} />
          <span>{c.title}</span>
        </SidebarMenuButton>
      ))}
    </div>
  );
}

export default Categories;