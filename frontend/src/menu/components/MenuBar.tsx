import { MenubarMenu, MenubarTrigger } from "@/app/components/ui/menubar";
import { api } from "@/app/lib/http";
import { Menubar } from "@base-ui/react"; 
import {
  useQuery,
} from '@tanstack/react-query'

type Category = {
  id: number;
  title: string;
  avatar: string;
};
type CategoriesProps = {
  setSid: (id: number) => void;
};


function MenuBar({ setSid }: CategoriesProps) {
  const getCategries = async () => {
      const res = await api.get("/menu/categories");
      return res.data;
  }

  const {data, error, isLoading} = useQuery<Category[]>({
    queryKey: ["categories"],
    queryFn: getCategries,
    
  });

  if (error) console.log("error");
  if (isLoading) console.log("loading")

  return (
    <Menubar className="mb-6 flex w-full gap-2 overflow-x-auto border-0 bg-transparent p-0 pb-1">
      {

        data?.map(c =>
          <MenubarMenu key={c.id}>
            <MenubarTrigger onClick={() => setSid(c.id)} className="min-h-11 whitespace-nowrap rounded-full border border-[#ddcfc4] bg-white px-4 py-2.5 text-sm font-semibold text-[#6f5b4e] transition active:scale-95 active:border-[#e85d2a] active:bg-[#e85d2a] active:text-white sm:hover:border-[#e85d2a] sm:hover:bg-[#e85d2a] sm:hover:text-white">{c.title}</MenubarTrigger>
          </MenubarMenu>
        )
      }
    </Menubar>
  );
}

export default MenuBar;
