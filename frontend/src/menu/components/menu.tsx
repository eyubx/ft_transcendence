import "@/index.css";
import Navbar from "@/menu/components/navbar";
import { useState, useEffect } from "react";
import {
  Dialog,
  DialogContent,
  DialogTrigger
} from "@/app/components/ui/dialog";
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

export function Opt({ fid }) {
  const [opt, setOpt] = useState<{ foodId: number }[]>([]);
  useEffect(() => {
    fetch("/options.json")
      .then((res) => res.json())
      .then(json => setOpt(json))
  }, []);

  const target = opt.find((f) => f.foodId === fid);
  const sauces = target?.options.filter(o => o.type === "sauce");
  const extras = target?.options.filter(o => o.type === "extra");
  const fries = target?.options.filter(o => o.type === "fries");

  return (
    <div className="space-y-4">
      <h1 className="font-bold text-xl">sauce</h1>
      <div className="flex justify-between gap-6">
        {sauces?.map((c) => (
          <div className="flex justify-between">
            <input type="checkbox" />
            <label>{c.name}</label>
          </div>
        ))}
      </div>
      <h1 className="font-bold text-xl">extra</h1>
      <div className="flex justify-between">
        {extras?.map((c) => (
          <div>
            <input type="checkbox" />
            <label>{c.name}</label>
          </div>
        ))}
      </div>
      <h1 className="font-bold text-xl">fries</h1>
      <div className="flex justify-between">
        {fries?.map((c) => (
          <div>
            <input type="checkbox" />
            <label>{c.name}</label>
          </div>
        ))}
      </div>
    </div>
  );

}

function Choices({ sid, setSid, setOpen, setFid }) {
  const [foods, setFoods] = useState<{ id: number, image: string, price: number, description: string, name: string }[]>([]);

  useEffect(() => {
    fetch("/foods.json")
      .then((res) => res.json())
      .then((json) => setFoods(json));
  }, []);

  const selectedFoods = foods.filter((f) => f.cuisineId === sid);

  return (
    <div className="border flex flex-col items-end m-9 bg-white rounded-2xl">
      <button onClick={() => setSid(0)} className="w-10 h-10 bg-gray-100 text-3xl hover:bg-gray-200 rounded-full font-mono m-2">x</button>
      <div className="p-4 m-3 grid gap-4 xl:grid-cols-8 lg:grid-cols-4 md:grid-cols-3 sm:grid-cols-1 bg-orange-50 rounded-2xl">
        {selectedFoods.map((c) => (
          <div
            key={c.id}
            className="bg-white gap-3 p-3 flex flex-col w-full h-full items-center rounded-2xl shadow-sm"
          >
            <img
              src={c.image}
              alt={c.name}
              className="w-full h-40 object-cover  rounded-xl"
            />
            <div className="flex justify-between w-full m-auto">
              <h1 className="text-xl font-extrabold">{c.name}</h1>
              <h1>{c.price} MAD</h1>
            </div>
            <p className="text-lg text-center line-clamp-3 flex-1">{c.description}</p>
            <Dialog>

              <DialogTrigger className="w-full">
                <button onClick={() => setFid(c.id)} className="w-full bg-orange-600 hover:bg-orange-700 text-white  font-bold p-2 rounded-full transition-colors">
                  Add to cart
                </button>
              </DialogTrigger>
              <DialogContent>
                <Opt fid={c.id} />
                <input type="text" className="border border-gray-400 p-3 rounded-lg" placeholder="some instruction in the cocking part...." />
                <div className="flex justify-between">
                  <div className="flex gap-3">
                    <button w-40 h-30 size-8 font-bold bg-orange-600 text-3xl >ewfwefwef-</button>
                    <button>1</button>
                    <button>+</button>
                  </div>
                  <p>le prix</p>
                </div>
                <button className="bg-orange-600 hover:bg-orange-700 text-3xl p-2 rounded-xl  text-white font-semibold">add</button>
              </DialogContent>
            </Dialog>
          </div>
        ))}
      </div>
    </div>

  );
}


export function Menu() {
  const [sid, setSid] = useState(1);
  const [open, setOpen] = useState(1);
  const [fid, setFid] = useState(1);

  return (
    <div className="text-black flex w-screen h-screen flex-col  bg-orange-50">
      <Dialog>
        <Navbar setOpen={setOpen} />
        {!sid ?
          <Categories setSid={setSid} />
          :
          <Choices sid={sid} setSid={setSid} setOpen={setOpen} setFid={setFid} />
        }
        <DialogContent className={`pt-9`}>
          <Cart />
        </DialogContent>
      </Dialog>
    </div>
  );
}