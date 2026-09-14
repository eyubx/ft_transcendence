import "@/index.css";
import Navbar from "@/menu/components/navbar";
import { useState, useEffect } from "react";
import { CloseButton } from "@heroui/react";
import Cart from "./cart";
function Categories({ setSid }) {
  const [data, setData] = useState<{ image: string, title: string, id: number }[]>([]);
  useEffect(() => {
    async function fetchCategories() {
      const res = await fetch("/cuisines.json");
      const json = await res.json();

      setData(json);
    }

    fetchCategories();
  }, []);

  return (
    <>

      <div className="p-6 grid w-full gap-5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-3">
        {data.map((c) => (
          <div
            onClick={() => setSid(c.id)}
            className={`overflow-hidden rounded-2xl flex items-end  justify-center h-52 bg-cover bg-center w-full border bg-white  duration-300 hover:scale-102`}
            style={{
              backgroundImage: `
          linear-gradient(to top, rgba(0,0,0,1), transparent),
          url("${c.image}")
          `,
            }}
          >


            <h1 className="text-4xl  p-1 font-semibold text-white">
              {c.title}
            </h1>
          </div>
        ))
        }
      </div >

    </>
  );
}

function Choices({ sid , setSid, setOpen}) {
  const [foods, setFoods] = useState<{ id: number, image: string, price: number, description: string, name: string }[]>([]);

  useEffect(() => {
    fetch("/foods.json")
      .then((res) => res.json())
      .then((json) => setFoods(json));
  }, []);

  const selectedFoods = foods.filter((f) => f.cuisineId === sid);

  return (
    <div className="border m-6 ">
      <button onClick={() => setSid(0)} className="size-8 bg-white rounded-full font-mono m-6">x</button>
      <div className="p-4 grid gap-4 xl:grid-cols-8 lg:grid-cols-4 md:grid-cols-3 sm:grid-cols-1 bg-orange-50 rounded-2xl">
        {selectedFoods.map((c) => (
          <div
            key={c.id}
            className="bg-white gap-3 p-3 flex flex-col w-full h-full items-center rounded-2xl shadow-sm"
          >
            <img
              src={c.image}
              alt={c.name}
              className="w-40 h-40 object-cover object-centerr rounded-xl"
            />
            <div className="flex justify-between w-full">
              <h1 className="text-xl font-extrabold">{c.name}</h1>
              <h1>{c.price} MAD</h1>
            </div>
            <p className="text-lg text-center line-clamp-3 flex-1">{c.description}</p>
            <button onClick={() => setOpen(0)} className="bg-orange-600 hover:bg-orange-700 text-white w-full font-bold p-2 rounded-full transition-colors">
              Add to cart
            </button>
          </div>
        ))}
      </div>
    </div>

  );
}

export function Menu() {
  const [sid, setSid] = useState(0);
  const [open, setOpen] = useState(1);

  return (
    <div className="flex w-screen h-screen flex-col  bg-orange-50">
      <Navbar setOpen={setOpen} />
      {!sid ?
        <Categories setSid={setSid} />
        :
        <Choices sid={sid} setOpen={setOpen} setSid={setSid}/>
      }
      {!open && <Cart setOpen={setOpen} />}
    </div>
  );
}