import { useState, useEffect } from "react";

function Categories({ setSid }) {
  const [data, setData] = useState<{ image: string, title: string, id: number }[]>([]);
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
    <>

      <div className="">
        {data.map((c) => (
          <div key={c.id}
            onClick={() => setSid(c.id)}
            className=" flex items-end  justify-center  bg-cover bg-center w-full border bg-orange-500"
          >


            <h1 className="text-4xl  p-1 font-semibold text-black">
              {c.title}
            </h1>
          </div>
        ))
        }
      </div >

    </>
  );
}

export default Categories;