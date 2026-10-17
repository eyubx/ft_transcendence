import { useState, useEffect } from "react";

function Categories({ setSid }) {
  const [data, setData] = useState<{ image: string, title: string, id: number }[]>([]);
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
      <div className="flex flex-col gap-2 m-3 mt-">
        {data.map((c) => (
          <div key={c.id}
            onClick={() => {
              setSetected( prev => prev === c.id ? null : c.id);
              setSid(c.id);
            }}
            className={`  scale-105 duration-90   p-2 font-semibold rounded-xl  ${selected === c.id ? "bg-orange-50  text-black": "text-gray-400"}`}
          >


            <h1 className={" p-2 rounded-lg  text-xl "}>
              {c.title}
            </h1>
          </div>
        ))
        }
      </div >
  );
}

export default Categories;